using System;
using System.Collections.Generic;

namespace Ledger.Core
{
    /// WHAT A PERSON IS LIKE, 0..1 each (BLUEPRINT-02 2.14; data/people): how
    /// steady, how greedy, how much he talks, how much he holds with the law,
    /// how long he bears a grudge; and whether the street in question is the one
    /// he lives on. A Gossiper with none (null) is weighed by the older fixed
    /// lines, as every row of the golden table before 24 December 2026 is.
    public sealed class Temper
    {
        public double Nerve = 0.5, Greed = 0.5, Mouth = 0.5, Law = 0.5, Grudge = 0.5;
        public bool OnOwnStreet;
    }

    /// FOLK: what one person catches of a man, what he holds of it, whether he
    /// passes it on, whether he goes to the police and what moves him, whom he
    /// suspects, what a constable makes of an answer, and where a pound came
    /// from (24 December 2026). ONE SET OF RULES in three languages: this file,
    /// Folk.h for the game and the browser's compiled town, and
    /// src/game/pieces/folk.js for the living town, which are held to the same
    /// rows (PerceptionGolden's Folk rows; evening-town/check/folk.mjs). The
    /// formulas are the blueprint's: 2.2.3 sight, 2.4.1 telling, 2.5.2 the
    /// report, the threat and the bribe, with his ruling of 18 December 2026 on
    /// damage done on a witness's own street; the good word's weights are the one
    /// evening's (agreed 23 December 2026). They stand here as numbers with names,
    /// as the Core keeps its numbers; data/tune.json is where they are set, and the
    /// folk check fails when the two part.
    public static class Folk
    {
        // ---- eyes and ears ----
        public const int Nothing = 0, ANoise = 1, AShape = 2, AMark = 3, AFace = 4, Known = 5;
        public const double ShapeAt = 35, MarkAt = 18, FaceAt = 8, KnownAt = 25, StillShapeOnlyBeyond = 8;

        /// The rung a watcher catches: light sets how far each reaches, and only
        /// knowing him gives the last. `turned`: his back. `still`: stood still in
        /// a doorway. `plain`: nothing about him to mark. `faceTimes`: how much of
        /// the face's reach is left (a coat worn at night buys doubt about it, 2.2.5).
        public static int Caught(double metres, double light, bool knows, bool view = true, bool turned = false, bool still = false, bool plain = false, double faceTimes = 1)
        {
            if (!view) return Nothing;
            int rung = Nothing;
            if (metres <= ShapeAt * light) rung = AShape;
            if (metres <= MarkAt * light && !plain) rung = AMark;
            if (!turned && metres <= FaceAt * light * faceTimes) rung = AFace;
            if (!turned && knows && metres <= KnownAt * light * faceTimes) rung = Known;
            if (still && metres > StillShapeOnlyBeyond) rung = Math.Min(rung, AShape);
            return rung;
        }

        static readonly double[] Sure = { 0, 0.2, 0.35, 0.55, 0.8, 0.95 };
        public static double SureOf(int rung) => rung <= 0 ? 0 : Sure[Math.Min(rung, Known)];

        // ---- telling ----
        public const double HopTimes = 0.8, Floor = 0.2, MouthBase = 0.5, MouthShare = 0.9,
            TellsStrangersFromMouth = 0.7, StrangerTie = 0.15, ClosedMouth = 0.2, ClosedNeedsTie = 0.5;

        /// Does he pass it on to this person, now that they are together? A tie of
        /// nought is no tie: only a talker tells a stranger.
        public static bool Passes(double sure, double tie, double mouth)
        {
            if (!(tie > 0)) tie = mouth >= TellsStrangersFromMouth ? StrangerTie : 0;
            if (mouth <= ClosedMouth && tie < ClosedNeedsTie) return false;
            return sure * tie * (MouthBase + MouthShare * mouth) >= Floor;
        }

        // ---- the witness ----
        public const double Bar = 0.5, Base = 0.05, SeriousTimes = 0.6, SeriousMiddle = 0.5, OwnStreet = 0.2, VictimAdds = 0.25,
            FearTimes = 0.35, RegardFrom = 0.5, Menace = 0.3;

        /// How grave a deed is on the scale the report term reads (2.5.2).
        public static double SeriousOf(Offence o) =>
            o == Offence.Killing ? 1.0 : o == Offence.Wounding || o == Offence.Robbery ? 0.7 : o == Offence.Assault ? 0.5 : o == Offence.Damage ? 0.3 : 0.0;

        /// Does he tell the police of it? `afraid`: he gave way to a threat or was
        /// knocked about: a window he then lets be; what is done to himself, or a
        /// man beaten, he weighs with his fear.
        public static bool WouldReport(double law, double nerve, double regard, double serious, bool ownStreet, bool victim,
            double menace = Menace, bool threatened = false, bool afraid = false)
        {
            if (afraid && !victim && serious < SeriousMiddle) return false;
            double near = victim ? VictimAdds : ownStreet ? OwnStreet : 0;
            double fear = threatened || afraid ? FearTimes * menace * (1 - nerve) : 0;
            double warm = Math.Max(0, regard - RegardFrom);
            return law + Base + SeriousTimes * (serious - SeriousMiddle) + near - fear - warm >= Bar;
        }

        /// Does a threat work on him?
        public static bool Yields(double nerve, double menace) => nerve < 0.5 * (0.8 + 0.4 * menace);

        /// Does he take money for it? `weeks`: the sum in weeks of his own money.
        public static bool TakesMoney(double greed, double law, double weeks, double serious) =>
            greed + 0.15 * Math.Min(weeks, 2) >= 0.55 + 0.2 * law * (0.5 + serious);

        // ---- the constable ----
        public static string Cause(bool victim, bool named, bool described, bool foundOnly, bool cut) =>
            victim ? "victim" : named ? "named" : cut && (described || foundOnly) ? "strong" : described ? "weak" : "none";

        /// What he does with one answer: takes, pockets, hand, warns, notes, leaves.
        public static string Officer(string cause, string act, bool watchOn, bool cut, bool warned, bool asked, bool caught = false)
        {
            if (act == "hit" || act == "shove") return "takes";
            if (act == "pay") return warned ? "takes" : "warns";
            if (cause == "victim" || act == "truth" || act == "right") return "takes";
            if (act == "pockets") return watchOn ? "takes" : "leaves";
            if (act == "run") return watchOn || (caught && cause == "named") ? "takes" : "notes";   // caught: run down (2.6.2)
            if (act == "refuse" || act == "nothing") return "notes";
            if (!asked && (cause == "named" || cause == "strong")) return cut && cause == "strong" ? "hand" : "pockets";
            return "leaves";
        }

        // ---- chance ----
        /// From the seed and a name alone (FNV-1a, folded once): the same question
        /// has the same answer in any order, before or after a save. 0 up to 1.
        public static double Roll(long seed, string name)
        {
            uint h = 2166136261u;
            string s = seed.ToString(System.Globalization.CultureInfo.InvariantCulture) + "|" + name;
            foreach (char c in s) h = unchecked((h ^ c) * 16777619u);
            h = unchecked((h ^ (h >> 16)) * 16777619u);
            return h / 4294967296.0;
        }
    }
}
