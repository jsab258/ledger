using System;
using System.Collections.Generic;
using System.Globalization;
using System.Text;
using Ledger.Core;

namespace Ledger.PerceptionGolden
{
    /// FOLK (24 December 2026): the rows that hold one set of rules in three
    /// languages. Folk|... is every rule of Folk.cs over a grid of plain values,
    /// answered by Folk.h and, out of this same table, by the living town's
    /// src/game/pieces/folk.js (evening-town/check/folk.mjs).
    ///
    /// FolkTown|seed|... is a seeded small town whose people have bodies: where
    /// the game says they are, who is on the telephone, what they are like, and
    /// one story; the answer is every person's copy of it after each hour. The
    /// C++ twin is FolkRows.h beside CoreGolden.h: it draws the same numbers in
    /// the same order, and the two are changed together or every row goes red.
    public static class FolkRows
    {
        static readonly CultureInfo Inv = CultureInfo.InvariantCulture;
        static string D(double v) => v.ToString("R", Inv);
        static string Bit(bool b) => b ? "1" : "0";
        static void Row(StringBuilder sb, params string[] parts) => sb.Append(string.Join("|", parts)).Append('\n');

        static readonly bool[] Both = { false, true };

        public static void Emit(StringBuilder sb)
        {
            foreach (var m in new double[] { 0, 1, 2.9, 3, 5, 5.6, 7, 8, 8.1, 12, 12.6, 17, 17.5, 17.6, 18, 18.1, 24.5, 25, 25.1, 35, 35.1, 62 })
                foreach (var l in new double[] { 0, 0.12, 0.25, 0.45, 0.6, 0.7, 1 })
                    foreach (var knows in Both) foreach (var turned in Both) foreach (var still in Both) foreach (var plain in Both)
                        Row(sb, "Folk", "caught", D(m), D(l), Bit(knows), "1", Bit(turned), Bit(still), Bit(plain), Folk.Caught(m, l, knows, true, turned, still, plain).ToString(Inv));
            Row(sb, "Folk", "caught", "3", "1", "1", "0", "0", "0", "0", Folk.Caught(3, 1, true, false).ToString(Inv));
            foreach (var m in new double[] { 1, 3, 5, 8, 10, 15, 25, 40 }) foreach (var l in new double[] { 0.25, 0.7, 1 }) foreach (var t in new double[] { 0.1, 0.4, 0.6, 1.6 }) foreach (var knows in Both)
                Row(sb, "Folk", "caughtFace", D(m), D(l), Bit(knows), D(t), Folk.Caught(m, l, knows, true, false, false, false, t).ToString(Inv));
            for (int r = -1; r <= 6; r++) Row(sb, "Folk", "sureOf", r.ToString(Inv), D(Folk.SureOf(r)));

            var part = new double[] { 0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1 };
            foreach (var sure in new double[] { 0, 0.05, 0.2, 0.36, 0.486, 0.5, 0.608, 0.76, 0.9, 0.95, 1 })
                foreach (var tie in part) foreach (var mouth in part)
                    Row(sb, "Folk", "passes", D(sure), D(tie), D(mouth), Bit(Folk.Passes(sure, tie, mouth)));

            foreach (var law in new double[] { 0.05, 0.1, 0.35, 0.4, 0.5, 0.55, 0.7, 0.9 })
                foreach (var nerve in new double[] { 0.1, 0.4, 0.7 })
                    foreach (var regard in new double[] { 0.1, 0.5, 0.6, 0.8 })
                        foreach (var serious in new double[] { 0.15, 0.3, 0.35, 0.5, 0.7, 1 })
                            foreach (var own in Both) foreach (var victim in Both)
                                foreach (var fear in new[] { "none", "threatened", "afraid" })
                                    Row(sb, "Folk", "wouldReport", D(law), D(nerve), D(regard), D(serious), Bit(own), Bit(victim), "0.6", fear,
                                        Bit(Folk.WouldReport(law, nerve, regard, serious, own, victim, 0.6, fear == "threatened", fear == "afraid")));
            foreach (var nerve in part) foreach (var menace in new double[] { 0.3, 0.45, 0.6, 0.8 })
                Row(sb, "Folk", "yields", D(nerve), D(menace), Bit(Folk.Yields(nerve, menace)));
            foreach (var greed in part) foreach (var law in new double[] { 0.05, 0.5, 0.9 }) foreach (var weeks in new double[] { 0, 0.2, 1, 2, 5 }) foreach (var serious in new double[] { 0.3, 0.5, 1 })
                Row(sb, "Folk", "takesMoney", D(greed), D(law), D(weeks), D(serious), Bit(Folk.TakesMoney(greed, law, weeks, serious)));

            foreach (var v in Both) foreach (var n in Both) foreach (var d in Both) foreach (var f in Both) foreach (var c in Both)
                Row(sb, "Folk", "cause", Bit(v), Bit(n), Bit(d), Bit(f), Bit(c), Folk.Cause(v, n, d, f, c));
            foreach (var cause in new[] { "victim", "named", "strong", "weak", "none" })
                foreach (var act in new[] { "hit", "shove", "pay", "truth", "right", "pockets", "run", "refuse", "nothing", "deny", "blame" })
                    foreach (var on in Both) foreach (var cut in Both) foreach (var warned in Both) foreach (var asked in Both)
                        Row(sb, "Folk", "officer", cause, act, Bit(on), Bit(cut), Bit(warned), Bit(asked), Folk.Officer(cause, act, on, cut, warned, asked));
            foreach (var cause in new[] { "victim", "named", "strong", "weak", "none" }) foreach (var on in Both)
                Row(sb, "Folk", "runDown", cause, Bit(on), Folk.Officer(cause, "run", on, false, false, false, true));

            foreach (var seed in new long[] { 0, 1, 2, 7, 4102, 123456789, -3 })
                foreach (var name in new[] { "", "ada", "peart", "hitsrita", "a_long_name_with_12_figures" })
                    Row(sb, "Folk", "roll", seed.ToString(Inv), name, D(Folk.Roll(seed, name)));

            for (int seed = 1; seed <= 400; seed++) Row(sb, "FolkTown", seed.ToString(Inv), Town((ulong)seed));
        }

        public const string CastJson = "{\"talk_range_m\":6,\"places\":{\"cafe\":{\"x_m\":0,\"z_m\":0,\"inside\":true},\"cafe_front\":{\"x_m\":0,\"z_m\":4},\"quay\":{\"x_m\":50,\"z_m\":0}}," +
            "\"areas\":{\"cafe\":{\"names\":[\"the cafe\"],\"places\":[\"cafe\",\"cafe_front\"]},\"quay\":{\"names\":[\"the quay\"],\"places\":[\"quay\"]}}," +
            "\"people\":[{\"id\":\"p\",\"routine\":[[0,\"off\"],[9,\"cafe\"],[11,\"quay\"]]},{\"id\":\"q\",\"routine\":[[0,\"off\"],[9,\"cafe\"],[10,\"quay\"]]}," +
            "{\"id\":\"r\",\"routine\":[[0,\"off\"],[10,\"quay\"]]},{\"id\":\"s\",\"routine\":[[0,\"off\"],[9,\"cafe_front\"]]}]," +
            "\"ties\":[[\"p\",\"q\",0.6],[\"q\",\"r\",0.45],[\"p\",\"s\",0.3]]}";
        static readonly string[] Ids = { "p", "q", "r", "s" };
        static readonly string[] Places = { "off", "cafe", "cafe_front", "quay" };
        static readonly string[] Spaces = { "", "street", "caff", "shop" };
        static readonly double[] Metres = { 0, 2, 5.9, 6.1, 14 };
        static readonly double[] Tenths = { 0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1 };

        static string Town(ulong seed)
        {
            ulong s = seed;
            int R(int n)
            {
                unchecked
                {
                    s += 0x9E3779B97F4A7C15UL;
                    ulong z = s;
                    z = (z ^ (z >> 30)) * 0xBF58476D1CE4E5B9UL;
                    z = (z ^ (z >> 27)) * 0x94D049BB133111EBUL;
                    return (int)((z ^ (z >> 31)) % (ulong)n);
                }
            }
            var cast = CastDay.Parse(CastJson);
            var graph = new SocialGraph();
            foreach (var (a, b, w) in cast.Ties) graph.Link(a, b, w);
            var mill = new GossipMill(graph);
            foreach (var id in cast.People) mill.Add(new Gossiper(id, id, new MemoryStore(id), new KnowledgeBase(), new SuspicionTracker()));
            // some have a temper, some not
            foreach (var id in Ids)
                if (R(4) > 0) mill.Get(id).Temper = new Temper { Nerve = Tenths[R(11)], Greed = Tenths[R(11)], Mouth = Tenths[R(11)], Law = Tenths[R(11)], OnOwnStreet = R(2) == 1 };
            mill.Get("p").Loyalty = Tenths[R(11)];
            if (R(4) == 0) mill.Get("p").NoReport.Add("player.window_e1");
            mill.Witness("p", new Fact("player", "window_e1", "seen"), "he put a window in", false, new GameTime(0, 9, 0), 0.95, false, 4);
            var hours = new TownHours();
            var sb = new StringBuilder();
            sb.Append(Bit(PoliceFile.WouldReport(mill.Get("p"), Offence.Damage, false, "player.window_e1"))).Append(Bit(PoliceFile.WouldReport(mill.Get("p"), Offence.Assault, true, null)));
            for (int m = 9 * 60; m < 12 * 60; m += TownRounds.MinutesBetweenRounds)
            {
                cast.NoBodies();
                foreach (var id in Ids)
                {
                    if (R(3) == 0) continue;   // the game has no body for him just now: his timetable
                    string place = Places[R(4)], space = Spaces[R(4)];
                    double x = Metres[R(5)], z = Metres[R(5)];
                    cast.BodyIs(id, 0, m / 60, place, space, x, z);
                }
                if (R(12) == 0) cast.CallIs(Ids[R(4)], Ids[R(4)], 0, m / 60);
                if (R(12) == 0)   // somebody with no mind here tells one of them
                {
                    string who = Ids[R(4)]; double sure = Tenths[R(11)]; int hops = R(4), rung = R(6) - 1;
                    if (mill.HeardFrom(who, "a passer-by", new Fact("player", "window_e1", "seen"), "he put a window in", false, GameTime.FromTotalMinutes(m), sure, hops, rung)) sb.Append('+').Append(who);
                }
                hours.RunTo(mill, cast, GameTime.FromTotalMinutes(m));
                if (m % 60 != 54) continue;
                sb.Append(';').Append((m / 60).ToString(Inv));
                foreach (var id in Ids)
                {
                    var r = mill.Get(id).Rumors.Find(q => q.Content.Predicate == "window_e1");
                    sb.Append(',').Append(cast.PlaceOf(id, 0, m / 60)).Append(':').Append(r == null ? "none" : D(Math.Round(r.Confidence * 1e9) / 1e9) + ":" + r.Hops.ToString(Inv));
                }
            }
            // the timetable stands behind the bodies for every other hour
            sb.Append(';').Append(cast.PlaceOf("p", 0, 13)).Append(cast.HoursTogetherPerWeek("p", "q").ToString(Inv)).Append(cast.DaysTogetherPerWeek("p", "s").ToString(Inv));
            return sb.ToString();
        }
    }
}
