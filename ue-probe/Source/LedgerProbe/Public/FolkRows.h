// THE FOLK ROWS OF THE GOLDEN TABLE, answered here (24 December 2026): the C++
// twin of ledger/PerceptionGolden/FolkRows.cs. It draws the same numbers in the
// same order; the two are changed together. Read by CoreGolden.h only.
#pragma once

#include "CastDay.h"
#include "Folk.h"
#include "Gossip.h"
#include "PoliceFile.h"
#include "TownRounds.h"

#include <cmath>
#include <cstdint>
#include <cstdlib>
#include <memory>
#include <string>
#include <vector>

namespace LedgerCore
{
	namespace FolkRows
	{
		inline double Num(const std::string& S) { return std::strtod(S.c_str(), nullptr); }
		inline bool Yes(const std::string& S) { return S == "1"; }

		inline const char* CastJson()
		{
			return "{\"talk_range_m\":6,\"places\":{\"cafe\":{\"x_m\":0,\"z_m\":0,\"inside\":true},\"cafe_front\":{\"x_m\":0,\"z_m\":4},\"quay\":{\"x_m\":50,\"z_m\":0}},"
				"\"areas\":{\"cafe\":{\"names\":[\"the cafe\"],\"places\":[\"cafe\",\"cafe_front\"]},\"quay\":{\"names\":[\"the quay\"],\"places\":[\"quay\"]}},"
				"\"people\":[{\"id\":\"p\",\"routine\":[[0,\"off\"],[9,\"cafe\"],[11,\"quay\"]]},{\"id\":\"q\",\"routine\":[[0,\"off\"],[9,\"cafe\"],[10,\"quay\"]]},"
				"{\"id\":\"r\",\"routine\":[[0,\"off\"],[10,\"quay\"]]},{\"id\":\"s\",\"routine\":[[0,\"off\"],[9,\"cafe_front\"]]}],"
				"\"ties\":[[\"p\",\"q\",0.6],[\"q\",\"r\",0.45],[\"p\",\"s\",0.3]]}";
		}

		struct Draw
		{
			std::uint64_t S;
			int operator()(int N)
			{
				S += 0x9E3779B97F4A7C15ULL;
				std::uint64_t Z = S;
				Z = (Z ^ (Z >> 30)) * 0xBF58476D1CE4E5B9ULL;
				Z = (Z ^ (Z >> 27)) * 0x94D049BB133111EBULL;
				return (int)((Z ^ (Z >> 31)) % (std::uint64_t)N);
			}
		};

		/// FromD writes a double as the table does (CoreGolden.h FromDouble).
		inline std::string Town(std::uint64_t Seed, std::string (*FromD)(double))
		{
			static const char* const Ids[] = { "p", "q", "r", "s" };
			static const char* const Places[] = { "off", "cafe", "cafe_front", "quay" };
			static const char* const Spaces[] = { "", "street", "caff", "shop" };
			static const double Metres[] = { 0, 2, 5.9, 6.1, 14 };
			static const double Tenths[] = { 0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1 };
			Draw R; R.S = Seed;
			CastDay Cast;
			std::string Err;
			if (!CastDay::Parse(CastJson(), Cast, Err)) return "cast";
			std::shared_ptr<SocialGraph> Graph = std::make_shared<SocialGraph>();
			for (const CastDay::Tie& T : Cast.Ties()) Graph->Link(T.A, T.B, T.W);
			GossipMill Mill(Graph);
			for (const std::string& P : Cast.People()) Mill.Add(std::make_shared<Gossiper>(P, P, std::make_shared<MemoryStore>(P), std::make_shared<KnowledgeBase>()));
			for (const char* Id : Ids)
			{
				if (R(4) == 0) continue;
				std::shared_ptr<Temper> T = std::make_shared<Temper>();
				T->Nerve = Tenths[R(11)]; T->Greed = Tenths[R(11)]; T->Mouth = Tenths[R(11)]; T->Law = Tenths[R(11)]; T->bOnOwnStreet = R(2) == 1;
				Mill.Get(Id)->TemperOf = T;
			}
			Mill.Get("p")->Loyalty = Tenths[R(11)];
			const std::string Topic = "player.window_e1";
			if (R(4) == 0) Mill.Get("p")->NoReport.insert(Topic);
			Mill.Witness("p", Fact("player", "window_e1", "seen"), "he put a window in", false, GameTime(0, 9, 0), 0.95, false, 4);
			TownHours Hours;
			std::string Out = PoliceFile::WouldReport(Mill.Get("p").get(), Offence::Damage, false, &Topic) ? "1" : "0";
			Out += PoliceFile::WouldReport(Mill.Get("p").get(), Offence::Assault, true, nullptr) ? "1" : "0";
			for (int M = 9 * 60; M < 12 * 60; M += TownRounds::MinutesBetweenRounds)
			{
				Cast.NoBodies();
				for (const char* Id : Ids)
				{
					if (R(3) == 0) continue;
					const char* Place = Places[R(4)];
					const char* Space = Spaces[R(4)];
					const double X = Metres[R(5)];
					const double Z = Metres[R(5)];
					Cast.BodyIs(Id, 0, M / 60, Place, Space, X, Z);
				}
				if (R(12) == 0)
				{
					const char* A = Ids[R(4)];
					const char* B = Ids[R(4)];
					Cast.CallIs(A, B, 0, M / 60);
				}
				if (R(12) == 0)
				{
					const char* Who = Ids[R(4)];
					const double Sure = Tenths[R(11)];
					const int Hops = R(4);
					const int Rung = R(6) - 1;
					if (Mill.HeardFrom(Who, "a passer-by", Fact("player", "window_e1", "seen"), "he put a window in", false, GameTime::FromTotalMinutes(M), Sure, Hops, Rung)) Out += std::string("+") + Who;
				}
				Hours.RunTo(&Mill, &Cast, GameTime::FromTotalMinutes(M));
				if (M % 60 != 54) continue;
				Out += ";" + std::to_string(M / 60);
				for (const char* Id : Ids)
				{
					RumorPtr Held;
					for (const RumorPtr& Q : Mill.Get(Id)->Rumors) if (!Held && Q->Content.Predicate == "window_e1") Held = Q;
					Out += "," + Cast.PlaceOf(Id, 0, M / 60) + ":";
					Out += !Held ? std::string("none") : FromD(std::nearbyint(Held->Confidence * 1e9) / 1e9) + ":" + std::to_string(Held->Hops);
				}
			}
			Out += ";" + Cast.PlaceOf("p", 0, 13) + std::to_string(Cast.HoursTogetherPerWeek("p", "q")) + std::to_string(Cast.DaysTogetherPerWeek("p", "s"));
			return Out;
		}

		/// One Folk row's answer; false when it is none this build knows.
		inline bool Answer(const std::vector<std::string>& F, std::string& Got, std::string (*FromD)(double))
		{
			const auto Bit = [](bool B) { return std::string(B ? "1" : "0"); };
			if (F[0] == "FolkTown" && F.size() == 3) { Got = Town(std::strtoull(F[1].c_str(), nullptr, 10), FromD); return true; }
			if (F[0] != "Folk" || F.size() < 4) return false;
			const std::string& Fn = F[1];
			if (Fn == "caught" && F.size() == 10) Got = std::to_string(Folk::Caught(Num(F[2]), Num(F[3]), Yes(F[4]), Yes(F[5]), Yes(F[6]), Yes(F[7]), Yes(F[8])));
			else if (Fn == "caughtFace" && F.size() == 7) Got = std::to_string(Folk::Caught(Num(F[2]), Num(F[3]), Yes(F[4]), true, false, false, false, Num(F[5])));
			else if (Fn == "sureOf") Got = FromD(Folk::SureOf(std::atoi(F[2].c_str())));
			else if (Fn == "passes" && F.size() == 6) Got = Bit(Folk::Passes(Num(F[2]), Num(F[3]), Num(F[4])));
			else if (Fn == "wouldReport" && F.size() == 11) Got = Bit(Folk::WouldReport(Num(F[2]), Num(F[3]), Num(F[4]), Num(F[5]), Yes(F[6]), Yes(F[7]), Num(F[8]), F[9] == "threatened", F[9] == "afraid"));
			else if (Fn == "yields" && F.size() == 5) Got = Bit(Folk::Yields(Num(F[2]), Num(F[3])));
			else if (Fn == "takesMoney" && F.size() == 7) Got = Bit(Folk::TakesMoney(Num(F[2]), Num(F[3]), Num(F[4]), Num(F[5])));
			else if (Fn == "cause" && F.size() == 8) Got = Folk::Cause(Yes(F[2]), Yes(F[3]), Yes(F[4]), Yes(F[5]), Yes(F[6]));
			else if (Fn == "officer" && F.size() == 9) Got = Folk::Officer(F[2], F[3], Yes(F[4]), Yes(F[5]), Yes(F[6]), Yes(F[7]));
			else if (Fn == "runDown" && F.size() == 5) Got = Folk::Officer(F[2], "run", Yes(F[3]), false, false, false, true);
			else if (Fn == "roll" && F.size() == 5) Got = FromD(Folk::Roll(std::atoll(F[2].c_str()), F[3]));
			else return false;
			return true;
		}
	}
}
