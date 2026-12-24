using System;
using System.Collections.Generic;
using System.Linq;
using Ledger.Core;

namespace Ledger.CoreTests
{
    /// PEOPLE MUST MEET BEFORE THEY TELL (24 December 2026). Where the game has a body for somebody, that is where he
    /// is, for the hour it is; and what a person is like decides what he passes on and whether he goes to the police.
    static partial class Program
    {
        static void TestBodies()
        {
            Console.WriteLine("People must meet before they tell:");
            const string json = "{\"talk_range_m\":6,\"places\":{\"cafe\":{\"x_m\":0,\"z_m\":0,\"inside\":true},\"quay\":{\"x_m\":50,\"z_m\":0}}," +
                "\"areas\":{\"cafe\":{\"names\":[\"the cafe\"],\"places\":[\"cafe\"]},\"quay\":{\"names\":[\"the quay\"],\"places\":[\"quay\"]}}," +
                "\"people\":[{\"id\":\"p\",\"routine\":[[0,\"cafe\"]]},{\"id\":\"q\",\"routine\":[[0,\"cafe\"]]},{\"id\":\"r\",\"routine\":[[0,\"quay\"]]}],\"ties\":[[\"p\",\"q\",0.8],[\"p\",\"r\",0.8]]}";
            (CastDay, GossipMill, TownHours) Town()
            {
                var c = CastDay.Parse(json);
                var graph = new SocialGraph();
                foreach (var (a, b, w) in c.Ties) graph.Link(a, b, w);
                var m = new GossipMill(graph);
                foreach (var id in c.People) m.Add(new Gossiper(id, id, new MemoryStore(id), new KnowledgeBase(), new SuspicionTracker()));
                m.Witness("p", new Fact("player", "window_e1", "seen"), "he put a window in", false, new GameTime(0, 9, 0), 0.95, false, 4);
                return (c, m, new TownHours());
            }
            bool Knows(GossipMill m, string id) => m.Get(id).Rumors.Count > 0;

            // By the timetable p and q sit in the cafe. The game has q out on the quay, with r.
            var (cast, mill, hours) = Town();
            for (int min = 540; min < 600; min += 6)
            {
                cast.NoBodies();
                cast.BodyIs("p", 0, 9, "cafe", "caff", 3, 3);
                cast.BodyIs("q", 0, 9, "quay", "street", 200, 10);
                hours.RunTo(mill, cast, GameTime.FromTotalMinutes(min));
            }
            Check(!Knows(mill, "q"), "two the timetable has at one table do not tell each other when the game has one of them on the quay");
            Check(cast.PlaceOf("q", 0, 9) == "quay" && cast.PlaceOf("q", 0, 10) == "cafe" && cast.RoutinePlaceOf("q", 0, 9) == "cafe",
                "where somebody is follows his body for the hour it was said for, and his timetable for every other");
            Check(cast.Together("q", "r", 0, 9) && !cast.Together("p", "q", 0, 9), "somebody with a body is with whoever the timetable has at that place, and with nobody at the place he left");
            Check(cast.HoursTogetherPerWeek("p", "q") == 168, "how often two meet in a week is their timetables', whatever the game has walked today");

            // One room of the game's own; out of doors, talking range; at home, nobody.
            cast.NoBodies();
            cast.BodyIs("p", 0, 9, "off", "shop", 0, 0); cast.BodyIs("q", 0, 9, "off", "shop", 9, 0); cast.BodyIs("r", 0, 9, "quay", "street", 0, 0);
            Check(cast.Together("p", "q", 0, 9) && !cast.Together("p", "r", 0, 9), "two in one room of the game's are together, and not with a man outside it");
            cast.BodyIs("p", 0, 9, "quay", "street", 5.9, 0);
            Check(cast.Together("p", "r", 0, 9), "out of doors they are together within talking range");
            cast.BodyIs("p", 0, 9, "quay", "street", 6.1, 0);
            Check(!cast.Together("p", "r", 0, 9), "and not a step beyond it");
            cast.BodyIs("p", 0, 9, "off", "", 0, 0); cast.BodyIs("r", 0, 9, "off", "", 0, 0);
            Check(!cast.Together("p", "r", 0, 9), "two who are each at home are not together");
            Check(!cast.BodyIs("nobody", 0, 9, "quay", "street", 0, 0) && !cast.BodyIs("p", 0, 9, "moon", "street", 0, 0) && !cast.BodyIs("p", 0, 9, "quay", "street", double.NaN, 0),
                "a body for nobody of the cast, at no place of the file, or at no metres is refused");

            // The telephone.
            var (cast2, mill2, hours2) = Town();
            cast2.CallIs("p", "r", 0, 9);
            hours2.RunTo(mill2, cast2, GameTime.FromTotalMinutes(540));
            Check(Knows(mill2, "r"), "on the telephone to each other they pass the news from the cafe to the quay");
            cast2.CallsAreOver();
            Check(!cast2.Together("p", "r", 0, 9) && !cast2.Together("p", "r", 0, 10), "and when the call is over they are where they were");

            // What they are like.
            var (cast3, mill3, hours3) = Town();
            mill3.Get("p").Temper = new Temper { Mouth = 0.1 };
            mill3.Get("q").Temper = new Temper { Mouth = 0.9 };
            hours3.RunTo(mill3, cast3, GameTime.FromTotalMinutes(540));
            Check(Knows(mill3, "q") && Math.Abs(mill3.Get("q").Rumors[0].Confidence - 0.76) < 1e-9, "a shut mouth tells a close friend, and what is told is worth four fifths, whatever the tie");
            var (cast4, mill4, hours4) = Town();
            var weak = new SocialGraph(); weak.Link("p", "q", 0.4);
            mill4 = new GossipMill(weak);
            foreach (var id in cast4.People) mill4.Add(new Gossiper(id, id, new MemoryStore(id), new KnowledgeBase(), new SuspicionTracker()));
            mill4.Witness("p", new Fact("player", "window_e1", "seen"), "he put a window in", false, new GameTime(0, 9, 0), 0.95, false, 4);
            mill4.Get("p").Temper = new Temper { Mouth = 0.1 };
            hours4.RunTo(mill4, cast4, GameTime.FromTotalMinutes(540));
            Check(!Knows(mill4, "q"), "and tells an acquaintance nothing");
            mill4.Get("p").Temper = new Temper { Mouth = 1.0 };
            mill4.Get("p").Rumors[0].Confidence = 1.0;
            hours4.RunTo(mill4, cast4, GameTime.FromTotalMinutes(546));
            Check(Knows(mill4, "q") && !Knows(mill4, "r"), "a talker tells whoever is there, and nobody who is not");

            var w = mill4.Get("p");
            w.Temper = new Temper { Law = 0.5, Nerve = 0.4, OnOwnStreet = true }; w.Loyalty = 0.3;
            Check(PoliceFile.WouldReport(w, Offence.Damage, false, "player.window_e1"), "a neighbour who holds with the law a little reports a window on his own street");
            w.Temper.OnOwnStreet = false;
            Check(!PoliceFile.WouldReport(w, Offence.Damage, false, "player.window_e1"), "and lets the same window be in another");
            w.Temper.OnOwnStreet = true; w.NoReport.Add("player.window_e1");
            Check(!PoliceFile.WouldReport(w, Offence.Damage, false, "player.window_e1"), "stopped by him he does not report it");
            Check(!w.Suppressed.Contains("player.window_e1"), "though the street still hears of it from him");
        }
    }
}
