// TRANSLITERATION of ledger/Assets/Scripts/Core/Folk.cs (24 December 2026): what
// one person catches of a man, whether he passes it on, whether he goes to the
// police and what moves him, and what a constable makes of an answer. The same
// rules in three languages (Folk.cs, this, src/game/pieces/folk.js), held to the
// same rows: PerceptionGolden's Folk rows here, evening-town/check/folk.mjs there.
//
// No Unreal type is in this file (the standing rule from 25 August).
#pragma once

#include <algorithm>
#include <cstdint>
#include <string>

namespace LedgerCore
{
	/// What a person is like, 0..1 each (Folk.cs Temper). A Gossiper with none is
	/// weighed by the older fixed lines.
	struct Temper
	{
		double Nerve = 0.5, Greed = 0.5, Mouth = 0.5, Law = 0.5, Grudge = 0.5;
		bool bOnOwnStreet = false;
	};

	namespace Folk
	{
		// ---- eyes and ears ----
		constexpr int Nothing = 0, ANoise = 1, AShape = 2, AMark = 3, AFace = 4, Known = 5;
		constexpr double ShapeAt = 35, MarkAt = 18, FaceAt = 8, KnownAt = 25, StillShapeOnlyBeyond = 8;

		inline int Caught(double Metres, double Light, bool bKnows, bool bView = true, bool bTurned = false, bool bStill = false, bool bPlain = false, double FaceTimes = 1)
		{
			if (!bView) return Nothing;
			int Rung = Nothing;
			if (Metres <= ShapeAt * Light) Rung = AShape;
			if (Metres <= MarkAt * Light && !bPlain) Rung = AMark;
			if (!bTurned && Metres <= FaceAt * Light * FaceTimes) Rung = AFace;
			if (!bTurned && bKnows && Metres <= KnownAt * Light * FaceTimes) Rung = Known;
			if (bStill && Metres > StillShapeOnlyBeyond) Rung = std::min(Rung, AShape);
			return Rung;
		}

		inline double SureOf(int Rung)
		{
			static const double Sure[] = { 0, 0.2, 0.35, 0.55, 0.8, 0.95 };
			return Rung <= 0 ? 0 : Sure[std::min(Rung, Known)];
		}

		// ---- telling ----
		constexpr double HopTimes = 0.8, Floor = 0.2, MouthBase = 0.5, MouthShare = 0.9,
			TellsStrangersFromMouth = 0.7, StrangerTie = 0.15, ClosedMouth = 0.2, ClosedNeedsTie = 0.5;

		inline bool Passes(double Sure, double Tie, double Mouth)
		{
			if (!(Tie > 0)) Tie = Mouth >= TellsStrangersFromMouth ? StrangerTie : 0;
			if (Mouth <= ClosedMouth && Tie < ClosedNeedsTie) return false;
			return Sure * Tie * (MouthBase + MouthShare * Mouth) >= Floor;
		}

		// ---- the witness ----
		constexpr double Bar = 0.5, Base = 0.05, SeriousTimes = 0.6, SeriousMiddle = 0.5, OwnStreet = 0.2, VictimAdds = 0.25,
			FearTimes = 0.35, RegardFrom = 0.5, Menace = 0.3;

		inline bool WouldReport(double Law, double Nerve, double Regard, double Serious, bool bOwnStreet, bool bVictim,
		                        double MenaceOfHim = Menace, bool bThreatened = false, bool bAfraid = false)
		{
			if (bAfraid && !bVictim && Serious < SeriousMiddle) return false;
			const double Near = bVictim ? VictimAdds : bOwnStreet ? OwnStreet : 0;
			const double Fear = bThreatened || bAfraid ? FearTimes * MenaceOfHim * (1 - Nerve) : 0;
			const double Warm = std::max(0.0, Regard - RegardFrom);
			return Law + Base + SeriousTimes * (Serious - SeriousMiddle) + Near - Fear - Warm >= Bar;
		}

		inline bool Yields(double Nerve, double MenaceOfHim) { return Nerve < 0.5 * (0.8 + 0.4 * MenaceOfHim); }

		inline bool TakesMoney(double Greed, double Law, double Weeks, double Serious)
		{
			return Greed + 0.15 * std::min(Weeks, 2.0) >= 0.55 + 0.2 * Law * (0.5 + Serious);
		}

		// ---- the constable ----
		inline std::string Cause(bool bVictim, bool bNamed, bool bDescribed, bool bFoundOnly, bool bCut)
		{
			return bVictim ? "victim" : bNamed ? "named" : bCut && (bDescribed || bFoundOnly) ? "strong" : bDescribed ? "weak" : "none";
		}

		inline std::string Officer(const std::string& CauseOf, const std::string& Act, bool bWatchOn, bool bCut, bool bWarned, bool bAsked, bool bCaught = false)
		{
			if (Act == "hit" || Act == "shove") return "takes";
			if (Act == "pay") return bWarned ? "takes" : "warns";
			if (CauseOf == "victim" || Act == "truth" || Act == "right") return "takes";
			if (Act == "pockets") return bWatchOn ? "takes" : "leaves";
			if (Act == "run") return bWatchOn || (bCaught && CauseOf == "named") ? "takes" : "notes";   // caught: run down (2.6.2)
			if (Act == "refuse" || Act == "nothing") return "notes";
			if (!bAsked && (CauseOf == "named" || CauseOf == "strong")) return bCut && CauseOf == "strong" ? "hand" : "pockets";
			return "leaves";
		}

		// ---- chance ----
		inline double Roll(long long Seed, const std::string& Name)
		{
			std::uint32_t H = 2166136261u;
			const std::string S = std::to_string(Seed) + "|" + Name;
			for (unsigned char C : S) H = (H ^ C) * 16777619u;
			H = (H ^ (H >> 16)) * 16777619u;
			return H / 4294967296.0;
		}
	}
}
