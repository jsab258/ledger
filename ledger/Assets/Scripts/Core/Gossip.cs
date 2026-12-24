using System;
using System.Collections.Generic;
using System.Linq;

namespace Ledger.Core
{
    /// Undirected weighted acquaintance graph: how likely, and how faithfully, two
    /// NPCs pass talk about a third party (usually the player). Weight is 0..1.
    public class SocialGraph
    {
        readonly Dictionary<string, Dictionary<string, double>> _ties =
            new Dictionary<string, Dictionary<string, double>>();

        public void Link(string a, string b, double weight)
        {
            if (a == b) return;
            Put(a, b, weight);
            Put(b, a, weight);
        }

        void Put(string from, string to, double w)
        {
            if (!_ties.TryGetValue(from, out var row)) { row = new Dictionary<string, double>(); _ties[from] = row; }
            row[to] = Math.Clamp(w, 0.0, 1.0);
        }

        public double Tie(string a, string b) =>
            _ties.TryGetValue(a, out var row) && row.TryGetValue(b, out var w) ? w : 0.0;

        public IEnumerable<string> Contacts(string id) =>
            _ties.TryGetValue(id, out var row) ? row.Keys : Enumerable.Empty<string>();
    }

    /// A propagating piece of talk about someone. Content is a structured Fact so it
    /// can be checked against what an NPC already knows; Confidence decays each hop so
    /// third-hand rumor carries less weight than an eyewitness account.
    public class Rumor
    {
        public Fact Content;       // e.g. player.location_d2_evening = warehouse
        public string OriginId;    // the first-hand source
        /// WHO TOLD THIS PERSON (the talk task of 7 October 2026): the one they
        /// heard it from, set at every retelling, so the hearer can say "Sheila
        /// told me" as well as the street knowing who first saw it (OriginId).
        /// Null when they saw it themselves (Hops 0) or nobody is known to have
        /// told them (a phone message, talk heard about the place).
        public string ToldById;
        public string Summary;     // human/LLM-readable phrasing of the content
        public double Confidence;  // 0..1
        public int Hops;           // 0 = witnessed first-hand
        public bool Sensitive;     // pertains to the player's hidden (night) life
        /// HOW WELL THE FIRST TELLER SAW THE MAN (town list 6n, 28 September):
        /// the rung they reached on the five-rung ladder (0 someone, 1 a
        /// silhouette, 2 a mark, 3 a face, 4 recognition), carried unchanged
        /// through every retelling, or -1 when nobody gave it. FINDINGS, 24
        /// September: a retold rumour did not carry it, so hearsay whose first
        /// teller had named the player could never raise anyone's suspicion
        /// (Suspecting.AccountOf reads it).
        public int OriginRung = -1;

        /// WHETHER THE STORY SAYS HE DID IT (Jafar's ruling of 30 September on
        /// the independent review's A5: "a witness's story is only as sure as
        /// the witness was. A noise or a shape is suspicion, never 'he did
        /// it'"): its first teller recognised him (rung 4, what names him in
        /// Suspecting), or it is no sighting on the ladder at all but a thing
        /// told as known (no rung: his night to the man at the landing, his
        /// answer to Sheila, a threat), as the Core has always filed a story
        /// about him. So every sighting must carry its rung. A noise, a shape,
        /// a mark or a face names nobody: what it gives is Suspecting's, never
        /// the street's "he did it"; a rung off the ladder names nobody either.
        public bool NamesHim => OriginRung == -1 || OriginRung >= 4;

        /// Two looks at the same thing, merged: a naming is never lost to a
        /// vaguer look (the independent check of the fix: a thing told as
        /// known, then a shape of their own, became the shape); else the better.
        internal static int MergeRung(int a, int b)
        {
            bool na = a == -1 || a >= 4, nb = b == -1 || b >= 4;
            if (na && nb) return Math.Max(a, b);
            if (na) return a;
            if (nb) return b;
            return Math.Max(a, b);
        }

        /// A FACT, not a story. Set only by a killing (combat-spec §7b).
        ///
        /// Every other rumour in this game can be muddied, bought quiet,
        /// scared quiet, held on a leash or simply left to go cold. None of
        /// that machinery touches a corpse — Age, Discredit, Contain and the
        /// hop decay in Tick all step over an indelible rumour. That
        /// asymmetry against literally everything else in the mill is the
        /// whole reason killing a witness is terrifying rather than
        /// efficient: it works, and it is the one thing you can never take
        /// back.
        public bool Indelible;

        public string TopicKey => $"{Content.Subject}.{Content.Predicate}";
    }

    /// One NPC's social side: their memory, what they factually know, how much they
    /// trust the player, the rumors they carry, and which of the player's two faces
    /// they belong to ("day", "night", or "both"). A thin aggregate the mill drives.
    public class Gossiper
    {
        public string Id;
        public string DisplayName;
        public string Circle = "day"; // "day" | "night" | "both"
        public MemoryStore Memory;
        public KnowledgeBase Knowledge;
        public SuspicionTracker Suspicion;
        public readonly List<Rumor> Rumors = new List<Rumor>();

        // How the player's damage control lands on this NPC. Greed: how readily they
        // take a bribe. Nerve: how hard they are to intimidate (high = won't scare).
        // Loyalty: goodwill toward the player. All 0..1.
        public double Greed = 0.5;
        public double Nerve = 0.5;
        public double Loyalty = 0.5;

        /// WHAT THEY ARE LIKE (Folk.cs, 24 December 2026), or null: the older
        /// fixed lines weigh them. With one, whether they pass a story on is the
        /// blueprint's rule (sureness, the tie and their mouth), a telling is
        /// worth HopDecay of the last whatever the tie, a talker tells whoever
        /// is with him, and PoliceFile.WouldReport reads their law and nerve.
        public Temper Temper;
        /// Deeds they will not go to the police over, by topic: talked round,
        /// paid or frightened. The street still hears of them from them (his
        /// ruling of 3 October: a threat stops a report, never the talk).
        public readonly HashSet<string> NoReport = new HashSet<string>();

        // Topics this NPC has agreed (or been made) to keep quiet about — they still
        // remember, but they won't pass it on.
        public readonly HashSet<string> Suppressed = new HashSet<string>();

        // Standing coercion (design-doc §6.3 strong hook): the player holds
        // something over them, and NOTHING about the player leaves their lips —
        // current topics and future ones alike. They remember everything.
        public bool Leashed;

        public Gossiper(string id, string displayName, MemoryStore memory,
            KnowledgeBase knowledge, SuspicionTracker suspicion, string circle = "day",
            double greed = 0.5, double nerve = 0.5, double loyalty = 0.5)
        {
            Id = id;
            DisplayName = displayName;
            Memory = memory ?? new MemoryStore(id);
            Knowledge = knowledge ?? new KnowledgeBase();
            Suspicion = suspicion ?? new SuspicionTracker();
            Circle = circle;
            Greed = greed;
            Nerve = nerve;
            Loyalty = loyalty;
        }

        public bool Holds(string topicKey, string value) =>
            Rumors.Any(r => r.TopicKey == topicKey && r.Content.Value == value);

        public Rumor Best(string topicKey) =>
            Rumors.Where(r => r.TopicKey == topicKey).OrderByDescending(r => r.Confidence).FirstOrDefault();

        /// The strongest telling of this PARTICULAR version of the story. The
        /// re-tell guards compare against this rather than Best(): two agents
        /// holding conflicting values must settle, not re-copy each other's
        /// version every round (audit 2026-07-27).
        public Rumor BestOfValue(string topicKey, string value) =>
            Rumors.Where(r => r.TopicKey == topicKey && r.Content.Value == value)
                  .OrderByDescending(r => r.Confidence).FirstOrDefault();
    }

    /// One thing that happened during a gossip round — for the sim report and for the
    /// player-facing "heat" readout.
    public class GossipEvent
    {
        public string FromId, ToId;
        public Rumor Rumor;
        public bool Contradiction; // the rumor collided with a claim the player made to ToId
        public bool Exposure;      // a night-life rumor reached a day-circle NPC
    }

    /// The rumor network. Seeds first-hand sightings, records the player's claims to
    /// individual NPCs, and — each round — lets socially-tied NPCs who are together
    /// pass talk along. Contradictions and cross-circle leaks move suspicion; nothing
    /// here calls the LLM (the model only voices the fallout later, in conversation).
    public class GossipMill
    {
        readonly Dictionary<string, Gossiper> _agents = new Dictionary<string, Gossiper>();
        readonly SocialGraph _graph;

        // Tunables. Confidence is multiplied by tie strength and this factor per hop;
        // a rumor stops spreading once it drops below the share floor.
        public double HopDecay = 0.8;
        public double MinConfidenceToShare = 0.2;
        public double ContradictionSuspicion = 0.35; // scaled by rumor confidence
        public double LeakSuspicion = 0.12;          // day-NPC hears a night rumor, no prior lie

        public GossipMill(SocialGraph graph) { _graph = graph ?? new SocialGraph(); }

        /// How strongly two people are connected, 0..1. Exposed as a
        /// passthrough rather than by handing out the graph: callers outside
        /// the mill want to ASK about a relationship, not to hold and
        /// possibly mutate the thing that defines every relationship.
        public double Tie(string a, string b) => _graph.Tie(a, b);

        public void Add(Gossiper g) => _agents[g.Id] = g;

        /// Takes somebody out of the network (roadmap M9: a resident who has
        /// drifted out of the player's attention band). REFUSES if they are
        /// carrying anything — a rumor or a memory — because dropping those
        /// would mean the world forgot something because the player walked away,
        /// and pillar P5 says the city's state is the save file. Returns whether
        /// they were actually removed.
        public bool Forget(string id)
        {
            var g = Get(id);
            if (g == null) return false;
            if (g.Rumors.Count > 0 || g.Memory.Events.Count > 0 || g.Suppressed.Count > 0 || g.Leashed)
                return false;
            _agents.Remove(id);
            return true;
        }
        /// NULL IS A MISS, NOT A THROW. `Dictionary.TryGetValue(null)` raises
        /// ArgumentNullException — the one lookup method whose whole purpose is
        /// not to throw. `SaveChaos` reached it through `SaveCodec`, from a
        /// saved agent record whose `id` key had been deleted, and the
        /// exception escaped `Restore` past the only type the front end catches.
        /// "No agent by that name" is the honest answer for a name that is not
        /// there, and null is not there.
        public Gossiper Get(string id) =>
            id != null && _agents.TryGetValue(id, out var g) ? g : null;
        public IEnumerable<Gossiper> Agents => _agents.Values;

        /// HOW MANY SIGHTINGS WERE OFFERED TO THIS MILL, AND HOW MANY IT
        /// REFUSED BECAUSE IT HAD NEVER HEARD OF THE WITNESS.
        ///
        /// Instance fields rather than statics: a test builds several mills and
        /// a static count would sum them into a number describing no world at
        /// all. `Dropped` is a subset of `Offered` by construction — both are
        /// incremented on the same call, before and after the one branch — so
        /// the ratio is a real fraction and not two counters that happen to sit
        /// near each other.
        ///
        /// A non-zero `Dropped` is not automatically a bug. It IS automatically
        /// a question, and there was no way to ask it before.
        public int WitnessesOffered { get; private set; }
        public int WitnessesDropped { get; private set; }

        /// How many rumour summaries say `word` out loud.
        ///
        /// WHY THIS IS IN CORE AND NOT A GREP. A rumour has two halves that
        /// look alike and are not: `Content` is a FACT, keyed on ids, and
        /// `Summary` is PROSE that a person reads on the ledger screen and a
        /// model reads in a prompt. The id for the player is the literal
        /// string `player`, which is correct in a Fact and is not a word any
        /// character in this game would ever say.
        ///
        /// It shipped. The panel readback from 0eeee6d holds four of these:
        ///
        ///     Rocco — "Mitch says it was player, and came to say so"
        ///
        /// and the sentence beside it, built by a different lambda, says
        /// "Novak" correctly. Same shape as the empty-slot bug repaired in
        /// that exact spot a day earlier — one idea, two implementations, and
        /// the one nobody looks at is the one missing a line. The earlier fix
        /// gave both halves ONE helper; the helper returns an ID, which is
        /// right for the fact and wrong for the words.
        ///
        /// A grep cannot find it because the leak is in the RUNNING world, not
        /// in the source: `{Accused(id)}` is an innocent-looking template, and
        /// what it interpolates depends on whether a witness had a name to
        /// give. So the check has to read the mill, and it lives here because
        /// Core is the layer that compiles and tests in this container.
        ///
        /// WHOLE WORDS. "a player's entrance" is a leak; "two players" is a
        /// different word and matching it would make the number un-actionable.
        public int SummariesSaying(string word)
        {
            if (string.IsNullOrEmpty(word)) return 0;
            int n = 0;
            foreach (var g in _agents.Values)
            {
                if (g == null) continue;
                foreach (var r in g.Rumors)
                    if (r != null && SaysWord(r.Summary, word)) n++;
            }
            return n;
        }

        /// Does `text` contain `word` as a whole word? Case-insensitive,
        /// because a sentence that starts "Player was seen…" is the same bug.
        public static bool SaysWord(string text, string word)
        {
            if (string.IsNullOrEmpty(text) || string.IsNullOrEmpty(word)) return false;
            for (int i = 0; i + word.Length <= text.Length; )
            {
                int at = text.IndexOf(word, i, StringComparison.OrdinalIgnoreCase);
                if (at < 0) return false;
                int end = at + word.Length;
                bool leftFree = at == 0 || !IsWordChar(text[at - 1]);
                bool rightFree = end >= text.Length || !IsWordChar(text[end]);
                if (leftFree && rightFree) return true;
                i = at + 1;
            }
            return false;
        }

        static bool IsWordChar(char c) => char.IsLetterOrDigit(c) || c == '_';

        /// A first-hand sighting enters the network. Confidence defaults to certain;
        /// a disguise (or distance, or darkness) passes less than 1.0 — the witness
        /// saw SOMETHING but can't swear to who, and everything downstream (spread,
        /// heat, bribe prices) inherits that doubt.
        /// FIRST-HAND, BUT NOT A SIGHTING (the independent review of 30 September,
        /// B7): the story is theirs first-hand, as Witness files it, and what they
        /// remember is `remembered` (null: nothing more, their own memory of it
        /// being written by the caller), never "I saw it myself" of something
        /// said to their face.
        public void WitnessRemembering(string witnessId, Fact content, string summary, bool sensitive, GameTime now,
            string remembered, double confidence = 1.0)
        {
            var g = Get(witnessId);
            int before = g?.Memory?.Events.Count ?? 0;
            Witness(witnessId, content, summary, sensitive, now, confidence);
            if (g?.Memory == null) return;
            g.Memory.KeepFirst(before);
            if (!string.IsNullOrEmpty(remembered)) g.Memory.Append(new MemoryEvent(now, "conversation", sensitive ? 0.9 : 0.6, remembered));
        }

        public void Witness(string witnessId, Fact content, string summary, bool sensitive, GameTime now,
            double confidence = 1.0, bool indelible = false, int rung = -1)
        {
            var w = Get(witnessId);
            // A DROPPED WITNESS IS NOW A NUMBER, BECAUSE IT WAS NOTHING AT ALL
            // AND IT COST THE PROJECT ITS ENTIRE CROWD.
            //
            // This line was `if (w == null) return;` — an early return with no
            // trace. Every crowd walker's body was spawned under a person's
            // name while their agent was registered under `r0000`-style ids, so
            // seven hundred people witnessed things for months and not one
            // observation was ever stored. Nothing anywhere went red: a mill
            // that files nothing and a mill that is never told anything produce
            // identical output, which is rule 3b in its purest form.
            //
            // The behaviour is unchanged on purpose — refusing an unknown
            // witness is CORRECT, and creating one here would invent people the
            // world does not have. What changes is that it now leaves a mark,
            // so the next id-space mismatch is a non-zero count somebody reads
            // rather than a silence somebody has to notice.
            //
            // `WitnessesOffered` is the denominator and it counts BEFORE the
            // refusal, so "nothing was offered" and "everything offered was
            // refused" cannot read the same. That is the whole lesson of the
            // three zeroes on 4 August.
            WitnessesOffered++;
            // A SIGHTING AT NaN IS DROPPED AND COUNTED (town list 6bw): it was
            // filed, told on at NaN, and left every hearer's suspicion NaN.
            if (w == null || double.IsNaN(confidence)) { WitnessesDropped++; return; }
            confidence = Math.Clamp(confidence, 0.0, 1.0);
            if (confidence >= 0.95) w.Knowledge.Learn(content); // only certainty becomes hard knowledge
            rung = Math.Clamp(rung, -1, 4);
            string topic = content.Subject + "." + content.Predicate;
            // WHERE A LOOK IS KNOWN, THEIR OWN SIGHTING IS KEPT BESIDE WHAT THEY
            // HEARD (town list 6n, the independent check): folded into the one
            // copy, a vaguer look of their own erased a telling that had named
            // him, and a heard body at certainty meant a later look of their own
            // was never theirs. Where nobody gave a rung, nothing below changes.
            bool rungKnown = rung >= 0;
            foreach (var x in w.Rumors)
                if (x.TopicKey == topic && x.Content.Value == content.Value && x.OriginRung >= 0) rungKnown = true;
            if (rungKnown)
            {
                Rumor own = null;
                foreach (var x in w.Rumors)
                    if (x.TopicKey == topic && x.Content.Value == content.Value && x.Hops == 0 && (own == null || NotFinite(own.Confidence) || x.Confidence > own.Confidence)) own = x;
                if (own == null)
                {
                    w.Rumors.Add(new Rumor
                    {
                        Content = content, OriginId = witnessId, Summary = summary,
                        Confidence = confidence, Hops = 0, Sensitive = sensitive,
                        Indelible = indelible, OriginRung = rung,
                    });
                }
                else
                {
                    // A second look of their own: the better of the two, as below.
                    own.OriginRung = Rumor.MergeRung(own.OriginRung, rung);
                    if (indelible && !own.Indelible)
                    {
                        own.Indelible = true;
                        own.Confidence = NotFinite(own.Confidence) ? confidence : Math.Max(own.Confidence, confidence);
                        own.Summary = summary;
                        if (own.Confidence >= 0.95) w.Knowledge.Learn(content);
                    }
                    else if (confidence > own.Confidence || NotFinite(own.Confidence))   // a copy at NaN gives way (town list 6bw)
                    {
                        own.Confidence = confidence;
                        own.Summary = summary;
                    }
                }
            }
            else
            {
            var already = w.BestOfValue(topic, content.Value);
            if (already == null)
            {
                w.Rumors.Add(new Rumor
                {
                    Content = content, OriginId = witnessId, Summary = summary,
                    Confidence = confidence, Hops = 0, Sensitive = sensitive,
                    Indelible = indelible,
                });
            }
            else if (indelible && !already.Indelible)
            {
                // Somebody who half-heard a scuffle later learns there was a
                // body in it. The doubtful version does not survive that: it
                // is upgraded in place, at whatever certainty the body
                // carries, rather than sitting alongside as a live maybe.
                already.Indelible = true;
                already.Confidence = NotFinite(already.Confidence) ? confidence : Math.Max(already.Confidence, confidence);
                already.Hops = 0;
                already.ToldById = null;
                already.Summary = summary;
                if (already.Confidence >= 0.95) w.Knowledge.Learn(content);
            }
            else if (confidence > already.Confidence || NotFinite(already.Confidence))   // a copy at NaN gives way (town list 6bw)
            {
                // A clearer second look strengthens a doubtful first one. This
                // used to drop the repeat on the floor, so no later sighting
                // could ever firm up an early maybe (audit 2026-07-27).
                already.Confidence = confidence;
                already.Hops = 0;
                already.ToldById = null;
                already.Summary = summary;
            }
            }
            w.Memory.Append(new MemoryEvent(now, "observation", sensitive ? 0.9 : 0.6,
                confidence >= 0.95 ? $"I saw it myself: {summary}"
                    : $"I think I saw it, couldn't swear to it: {summary}"));
        }

        /// The player tells one NPC something checkable. Recorded so a later rumor can
        /// contradict it: this is how a lie eventually catches up with the liar.
        ///
        /// A CLAIM THE LISTENER ALREADY KNOWS TO BE FALSE IS REMEMBERED AND
        /// NEVER LEARNED. `Learn` replaces on topic, because people update, so
        /// the version that stored every claim wrote a caught lie OVER the
        /// witnessed fact that had just caught it, and the listener's own
        /// knowledge then agreed with the liar. `KnowledgeBase` says "an NPC
        /// cannot be talked out of what it knows"; this is the method that has
        /// to keep that true, because it is the only one through which the
        /// player talks.
        ///
        /// The arithmetic of the old behaviour was exact rather than
        /// rhetorical. `Claims.Process` raises suspicion 0.15 on a
        /// contradiction and lowers it 0.03 when the story checks out, and
        /// every repeat of a stored lie reads Consistent, so the fifth
        /// repetition of a lie the listener had already caught returned them
        /// to where they stood before catching it and the sixth was a net gain
        /// in trust for having lied.
        ///
        /// CHECK BEFORE LEARN is the same order `Tick` keeps below, and for
        /// the same reason: learning first makes the listener's new fact agree
        /// with itself and swallow the contradiction it was supposed to
        /// expose. `Learn` is not the place for the rule, because
        /// replace-on-topic is CORRECT for witnessing, for a restored save and
        /// for a planted fact. Only this method knows the fact arrived by
        /// being TOLD.
        ///
        /// Returns what it did, so a caller can count refusals beside catches
        /// (`LawHost.ClaimsRefused` against `ClaimsCaught`). Contradiction
        /// means refused, anything else means learned. An NPC this mill has
        /// never heard of returns Unknown having recorded nothing at all,
        /// which is why a caller seeing a catch without a refusal should read
        /// broken wiring rather than an honest claim.
        public ClaimResult PlayerClaims(string npcId, Fact claim, GameTime now)
        {
            var n = Get(npcId);
            if (n == null) return ClaimResult.Unknown;
            var verdict = n.Knowledge.CheckClaim(claim);
            if (verdict != ClaimResult.Contradiction) n.Knowledge.Learn(claim);
            // THE MEMORY LINE IN BOTH CASES. The town keeps "he told me X"
            // whatever the telling turned out to be worth, and `Claims.Process`
            // has already written the 0.8-salience "they lied to me" line, so a
            // caught lie is remembered twice at two saliences: what was said,
            // and what it was worth.
            n.Memory.Append(new MemoryEvent(now, "conversation", 0.4,
                $"The new owner told me: {claim.Predicate.Replace('_', ' ')} was {claim.Value}."));
            return verdict;
        }

        /// One gossip round. `together` decides which tied pairs are actually in a
        /// position to talk this round (co-located in game, or always-true in tests).
        /// Returns everything that propagated, for logging.
        // WHAT A TELLING THAT NAMES HIM DOES TO THE LISTENER (Jafar's ruling of
        // 30 September on the independent review's A5): once a telling, at the
        // first copy that names him and actually reaches them, the one told or a
        // version passed quietly beside it (the golden row OneTelling: a shape of
        // the teller's own and a naming heard beside it); never for a naming the
        // teller only holds (the independent check of the fix: too faint to pass,
        // bought quiet, or picked up this very round). A noise or a shape
        // contradicts nothing he said and shows no double life. Returns whether
        // it contradicted his word (else whether it exposed his nights).
        (bool contradiction, bool exposure) NamingReaches(Gossiper listener, Rumor r, double passed, string why, string whyLeak)
        {
            if (listener.Knowledge.CheckClaim(r.Content) == ClaimResult.Contradiction)
            {
                listener.Suspicion.Raise(ContradictionSuspicion * passed, why);
                return (true, false);
            }
            if (r.Sensitive && listener.Circle == "day")
            {
                listener.Suspicion.Raise(LeakSuspicion * passed, whyLeak);
                return (false, true);
            }
            return (false, false);
        }

        /// MICKEY'S OWN HANDLE IT PRIVATELY (Jafar's ruling of 1 October: "Ron and
        /// Sheila ... handle what they saw privately: a word with him, a warning, a
        /// favour owed"; grassing is the last thing a loyal person does): who keeps
        /// his deeds to themselves, set from the cast (CastDay.MickeysOwn) whenever
        /// the town's rounds run with it. They pass a story of his deeds (a
        /// sensitive story about him) to nobody, and their talk is not the street's
        /// (PoliceFile.Loudness); what shows to his face is still theirs. A body is
        /// not a story: it travels as ever. Null: nobody does, as before.
        public Func<string, bool> KeepsHisDeedsFor { get; set; }

        bool KeepsHisDeeds(Gossiper teller, Rumor r) =>
            KeepsHisDeedsFor != null && teller != null && r != null && !r.Indelible && r.Sensitive
            && r.Content != null && r.Content.Subject == "player" && KeepsHisDeedsFor(teller.Id);

        /// Whether this person keeps his deeds to themselves (KeepsHisDeedsFor).
        public bool KeepsHisDeedsToThemselves(string id) => KeepsHisDeedsFor != null && id != null && KeepsHisDeedsFor(id);

        /// HOW SURELY A STORY ARRIVES from this speaker across this tie, nought
        /// when he does not tell it. A body arrives as true as it left. By the
        /// older line it fades with the tie; for somebody whose temper is known
        /// (Folk.Passes, BLUEPRINT-02 2.4.1) the tie and his mouth decide whether
        /// it is told at all, and each telling is worth HopDecay of the last.
        double ToldAt(Gossiper speaker, Rumor x, double tie) =>
            x.Indelible ? x.Confidence
            : speaker.Temper == null ? x.Confidence * tie * HopDecay
            : Folk.Passes(x.Confidence, tie, speaker.Temper.Mouth) ? x.Confidence * HopDecay : 0;
        bool TooFaint(Gossiper speaker, double passed) =>
            NotFinite(passed) || (speaker.Temper == null ? passed < MinConfidenceToShare : !(passed > 0));

        public List<GossipEvent> Tick(GameTime now, Func<string, string, bool> together = null)
        {
            var events = new List<GossipEvent>();

            // Snapshot each agent's rumors so a rumor picked up THIS round doesn't also
            // hop again in the same round (keeps spread to one hop per round, and the
            // loop deterministic and terminating).
            var snapshot = _agents.Values.ToDictionary(a => a.Id, a => a.Rumors.ToList());

            foreach (var speaker in _agents.Values)
            {
                // The speaker's copies in telling order, built once per speaker
                // (the fourth pass: once per pair it cost four times the tick).
                if (snapshot[speaker.Id].Count == 0) continue;   // nothing to tell, nobody to ask after
                var slots = TellingSlots(snapshot[speaker.Id]);
                var temper = speaker.Temper;
                IEnumerable<string> with = _graph.Contacts(speaker.Id);
                if (temper != null && temper.Mouth >= Folk.TellsStrangersFromMouth && together != null)
                    with = with.Concat(_agents.Keys.Where(id => id != speaker.Id && _graph.Tie(speaker.Id, id) <= 0));   // a talker tells whoever is there
                foreach (var listenerId in with)
                {
                    var listener = Get(listenerId);
                    if (listener == null) continue;
                    if (together != null && !together(speaker.Id, listenerId)) continue;

                    double tie = _graph.Tie(speaker.Id, listenerId);
                    if (tie <= 0 && temper == null) continue;
                    // One story, one telling a round: where a rung is involved a
                    // speaker may hold their own look and what they heard side by
                    // side, and each copy raised the listener's suspicion again
                    // (the independent check's second pass). The surest copy of a
                    // version is the telling; the rest go in quietly (the third pass).
                    HashSet<string> toldThisRound = null, namedThisTelling = null;
                    foreach (var (r, version) in SurestFirst(slots, x => ToldAt(speaker, x, tie)))
                    {
                        // NEVER TOLD AT NaN OR AN INFINITY (town list 6bw): no
                        // comparison below stops a NaN, indelible or not.
                        if (NotFinite(r.Confidence)) continue;
                        if (r.Confidence < MinConfidenceToShare && !r.Indelible) continue;
                        // Money and hooks buy silence about STORIES. Nobody keeps
                        // a body to themselves because they were paid to.
                        if (!r.Indelible && speaker.Suppressed.Contains(r.TopicKey)) continue; // bribed/scared into silence
                        if (KeepsHisDeeds(speaker, r)) continue; // Mickey's own handle it privately
                        if (!r.Indelible && speaker.Leashed && r.Content.Subject == "player") continue; // held by a hook
                        // A body arrives at the far end of the street exactly as
                        // true as it left. Hop decay is how a story turns into a
                        // maybe; this is not a story.
                        double passed = ToldAt(speaker, r, tie);
                        if (TooFaint(speaker, passed)) continue;   // a tie at NaN passes nothing

                        // Don't re-tell something the listener already holds at least as
                        // strongly — stops rumors amplifying by bouncing back and forth.
                        // Compared against the listener's best rumor OF THIS VALUE, not
                        // the topic's best overall: when two agents hold conflicting
                        // values, comparing against the overall best let each re-add an
                        // identical copy of the other's version every round, growing
                        // Rumors and Memory without bound (audit 2026-07-27).
                        var weigh = Weigh(listener, r, passed);
                        if (weigh == Telling.Held) continue;
                        if (weigh == Telling.New && version != null && !(toldThisRound ??= new HashSet<string>()).Add(version)) weigh = Telling.Quiet;


                        var heard = new Rumor
                        {
                            Content = r.Content, OriginId = r.OriginId, Summary = r.Summary,
                            Confidence = passed, Hops = r.Hops + 1, Sensitive = r.Sensitive,
                            Indelible = r.Indelible, OriginRung = r.OriginRung, ToldById = speaker.Id,
                        };
                        listener.Rumors.Add(heard);
                        bool firstNaming = heard.NamesHim && (namedThisTelling ??= new HashSet<string>()).Add(r.TopicKey);
                        string whyContra = $"a rumor about {r.TopicKey} contradicts what the new owner told me";
                        const string whyLeak = "heard something that doesn't fit the person I thought I knew";
                        if (weigh == Telling.Quiet)
                        {
                            // A naming is new to them though the story is not: it is
                            // remembered, so they can say who told them (the third pass).
                            if (heard.OriginRung >= 4)
                                listener.Memory.Append(new MemoryEvent(now, "heard", Math.Clamp(passed * 0.8, 0.2, 0.85),
                                    $"I heard from {speaker.DisplayName} that {r.Summary}"));
                            // The naming passed quietly beside a vaguer telling does what
                            // a naming does, once (no event: the story is not new).
                            if (firstNaming && NamingReaches(listener, r, passed, whyContra, whyLeak).contradiction)
                                listener.Memory.Append(new MemoryEvent(now, "observation", 0.85,
                                    $"What I heard about {r.TopicKey.Replace("player.", "")} doesn't match what they told me to my face."));
                            if (heard.Indelible && heard.Confidence >= 0.95) listener.Knowledge.Learn(heard.Content);
                            continue;
                        }
                        listener.Memory.Append(new MemoryEvent(now, "heard",
                            Math.Clamp(passed * 0.8, 0.2, 0.85),
                            $"I heard from {speaker.DisplayName} that {r.Summary}"));

                        var ev = new GossipEvent { FromId = speaker.Id, ToId = listenerId, Rumor = heard };

                        // Consequence 1: the rumor collides with a claim the player made
                        // to this listener — the lie is exposed. Consequence 2: a
                        // night-life secret reaches someone from the player's daytime
                        // world — the double life springs a leak. Both only for a copy
                        // that names him (NamingReaches).
                        if (firstNaming)
                        {
                            var (contra, exposed) = NamingReaches(listener, r, passed, whyContra, whyLeak);
                            if (contra)
                                listener.Memory.Append(new MemoryEvent(now, "observation", 0.85,
                                    $"What I heard about {r.TopicKey.Replace("player.", "")} doesn't match what they told me to my face."));
                            ev.Contradiction = contra;
                            ev.Exposure = exposed;
                        }

                        // AFTER the contradiction check, never before: an
                        // indelible rumour arrives at certainty however many
                        // mouths it crossed, and certainty is hard knowledge.
                        // Learning it first would make the listener's own new
                        // fact agree with itself and swallow the very
                        // contradiction the killing is supposed to expose.
                        if (heard.Indelible && heard.Confidence >= 0.95)
                            listener.Knowledge.Learn(heard.Content);

                        events.Add(ev);
                    }
                }
            }
            return events;
        }

        /// A TELLING FROM SOMEBODY THIS MILL HAS NO MIND FOR (24 December 2026): a
        /// passer-by, or a person of the browser's town outside the cast, told one
        /// of ours. `passed` is how surely it arrives, already weighed by whoever
        /// told it; `hops` how many mouths it has crossed, this one counted. It is
        /// kept, remembered and weighed as a telling in Tick is. True when it was
        /// news to them.
        public bool HeardFrom(string listenerId, string fromName, Fact content, string summary, bool sensitive, GameTime now,
            double passed, int hops, int rung = -1, string originId = "")
        {
            var listener = Get(listenerId);
            if (listener == null || NotFinite(passed) || !(passed > 0)) return false;
            passed = Math.Min(passed, 1);
            var r = new Rumor
            {
                Content = content, OriginId = originId ?? "", Summary = summary, Confidence = passed,
                Hops = Math.Max(1, hops), Sensitive = sensitive, OriginRung = Math.Clamp(rung, -1, 4),
            };
            if (Weigh(listener, r, passed) != Telling.New) return false;
            listener.Rumors.Add(r);
            listener.Memory.Append(new MemoryEvent(now, "heard", Math.Clamp(passed * 0.8, 0.2, 0.85), $"I heard from {fromName} that {summary}"));
            if (r.NamesHim && NamingReaches(listener, r, passed, $"a rumor about {r.TopicKey} contradicts what the new owner told me",
                    "heard something that doesn't fit the person I thought I knew").contradiction)
                listener.Memory.Append(new MemoryEvent(now, "observation", 0.85,
                    $"What I heard about {r.TopicKey.Replace("player.", "")} doesn't match what they told me to my face."));
            return true;
        }

        /// WHAT A TELLING GIVES A LISTENER: nothing, if they hold this
        /// version of the story at least as surely (the old guard, which stops
        /// stories breeding), and, when the telling carries its first teller's
        /// rung, a copy at least as well identified (town list 6n, the
        /// independent check: a telling that named him was dropped because a
        /// vaguer version was already held more surely). With no rung it is
        /// the old guard exactly.
        ///
        /// Only a naming counts (a heard rung matters only at 4), and only a
        /// naming held at least as surely stops it (the second pass: a faded
        /// one at 0.1 blocked a fresh one). A telling let through for its
        /// naming alone, or a second copy of a version already told this round,
        /// is the same story already held, so it is kept quietly: no second
        /// raise of suspicion and no event. A memory only when it names him,
        /// for the name is news and they must be able to say who told them
        /// (the third pass).
        enum Telling { New, Held, Quiet }

        /// The copies a speaker tells, in their own order, except that where a
        /// version carries a rung its copies are told surest first, so the
        /// round's one telling is the surest as it would arrive (the third pass:
        /// a faint heard copy was told in full and the speaker's own sure look
        /// went in quietly, so the listener's suspicion rose by a third).
        /// With no rung anywhere the order is exactly as held.
        /// Each copy yielded with its version ("topic=value") when the version
        /// carries a rung, else null (such a copy is told as it always was).
        static IEnumerable<(Rumor r, string version)> SurestFirst(List<TellingSlot> slots, Func<Rumor, double> passedOf)
        {
            foreach (var slot in slots)
            {
                if (slot.Copies == null) { yield return (slot.Single, null); continue; }
                var copies = slot.Copies.Count == 1 ? slot.Copies : slot.Copies.OrderByDescending(passedOf).ToList();
                foreach (var r in copies) yield return (r, slot.Version);
            }
        }

        /// One place in a speaker's telling: a copy told as it always was, or
        /// every copy of a version that carries a rung, grouped where the first
        /// of them stood. Built once per speaker, the key once per copy; only
        /// the order within a group waits for the listener, since it turns on
        /// the tie between them.
        struct TellingSlot { public Rumor Single; public string Version; public List<Rumor> Copies; }

        static List<TellingSlot> TellingSlots(List<Rumor> copies)
        {
            var slots = new List<TellingSlot>(copies.Count);
            bool anyRung = false;
            foreach (var x in copies) if (x.OriginRung >= 0) { anyRung = true; break; }
            if (!anyRung)
            {
                foreach (var r in copies) slots.Add(new TellingSlot { Single = r });
                return slots;
            }
            var keys = new string[copies.Count];
            var rungVersions = new HashSet<string>();
            for (int i = 0; i < copies.Count; i++)
            {
                keys[i] = copies[i].TopicKey + "=" + copies[i].Content.Value;
                if (copies[i].OriginRung >= 0) rungVersions.Add(keys[i]);
            }
            var at = new Dictionary<string, int>();
            for (int i = 0; i < copies.Count; i++)
            {
                if (!rungVersions.Contains(keys[i])) { slots.Add(new TellingSlot { Single = copies[i] }); continue; }
                if (at.TryGetValue(keys[i], out int s)) { slots[s].Copies.Add(copies[i]); continue; }
                at[keys[i]] = slots.Count;
                slots.Add(new TellingSlot { Version = keys[i], Copies = new List<Rumor> { copies[i] } });
            }
            return slots;
        }

        /// How much stronger a telling must be than what the listener holds to
        /// be news to them. Not zero: ageing multiplies both copies by the same
        /// factor, and the same story told again the same way then comes out
        /// one rounding step stronger about half the time, and was taken for
        /// news, a copy and a raise each time (town list 6bs, the independent
        /// check: 128 of 293 tellings over 72 hours of the forty).
        public const double SameStrength = 1e-9;

        /// A CONFIDENCE THAT IS NOT A NUMBER IS NOT HELD (town list 6bw, the
        /// independent check): NaN or an infinity, from a hand-edited save or a
        /// tie at NaN, was told on, stood in a listener's way as "held" so no
        /// real telling reached them, kept a clearer sighting from replacing
        /// it, and could not be saved. Such a copy is never told, counts for
        /// nothing, gives way to any sighting, and is forgotten with the next
        /// hour's ageing.
        internal static bool NotFinite(double c) => double.IsNaN(c) || double.IsInfinity(c);

        static Telling Weigh(Gossiper listener, Rumor r, double passed)
        {
            var existing = listener.BestOfValue(r.TopicKey, r.Content.Value);
            if (existing == null || NotFinite(existing.Confidence) || existing.Confidence < passed - SameStrength) return Telling.New;
            // A telling that names him (a recognition, or a thing told as known)
            // gets through a vaguer version held as surely (Rumor.NamesHim).
            if (!r.NamesHim) return Telling.Held;
            foreach (var x in listener.Rumors)
                if (x.TopicKey == r.TopicKey && x.Content.Value == r.Content.Value && x.NamesHim && !NotFinite(x.Confidence) && x.Confidence >= passed - SameStrength)
                    return Telling.Held;
            return Telling.Quiet;
        }
        /// Suspicion-driven escalation (design-doc §6.4): a suspicious NPC doesn't
        /// wait for chance encounters — they seek someone out and ASK. A directed,
        /// deterministic exchange: the partner tells the checker everything they're
        /// willing to share about the player (suppression and leashes respected;
        /// leashed checkers don't check — the hook's protection). Same consequence
        /// rules as organic gossip: contradictions with the player's claims and
        /// cross-circle leaks move the checker's suspicion further.
        public List<GossipEvent> CompareNotes(string checkerId, string partnerId, GameTime now)
        {
            var events = new List<GossipEvent>();
            var checker = Get(checkerId);
            var partner = Get(partnerId);
            if (checker == null || partner == null || checker.Leashed) return events;

            checker.Memory.Append(new MemoryEvent(now, "conversation", 0.6,
                $"I asked {partner.DisplayName} straight out what they knew about the new owner."));

            double tie = System.Math.Max(_graph.Tie(checkerId, partnerId), 0.5); // asking directly beats a weak tie
            // A BODY SURVIVES ALL THREE OF THESE, AND HERE IT DID NOT.
            //
            // `Tick` exempts an INDELIBLE rumour from the confidence floor,
            // from suppression and from the leash, on the stated design that a
            // body "is the one lead that cannot be managed off the table, so no
            // amount of information landscaping makes Ellis's case answerable
            // once there is one". `Ellis` reads it that way too.
            //
            // This method exempted it from none of them, so a hook or a bribe
            // on a witness stopped them answering a direct question about a
            // corpse they saw — while the same witness would still have
            // volunteered it in ordinary conversation through `Tick`. One idea,
            // two implementations, and the one nobody looks at is the one
            // missing a line. Found 2026-08-04 by reading the file rather than
            // by a build, which is the only way this class of fault ever
            // surfaces: both paths compile, both are tested, and they simply
            // disagree.
            //
            // AND THE PARTNER'S LEASH IS NO LONGER TESTED INSIDE THE LOOP. It
            // does not depend on the rumour, so it belongs where it is decided
            // once — and sitting after two per-rumour filters it read as though
            // it might.
            HashSet<string> askedToldThisRound = null, askedNamed = null;
            foreach (var (r, askedVersion) in SurestFirst(TellingSlots(partner.Rumors.ToList()), x => ToldAt(partner, x, tie)))
            {
                if (NotFinite(r.Confidence)) continue;   // never told at NaN or an infinity, as Tick (town list 6bw)
                if (r.Content.Subject != "player") continue;
                if (r.Confidence < MinConfidenceToShare && !r.Indelible) continue;
                if (!r.Indelible && partner.Suppressed.Contains(r.TopicKey)) continue;
                if (!r.Indelible && partner.Leashed) continue;
                if (KeepsHisDeeds(partner, r)) continue;

                // A BODY ARRIVES AS TRUE AS IT LEFT, asked about or not (town list
                // 6n): this used the decay and dropped the mark, so asking a
                // witness about a killing gave a weakened copy that could be
                // talked away, while ordinary talk (Tick) passed it on whole.
                double passed = ToldAt(partner, r, tie);
                if (TooFaint(partner, passed)) continue;
                // Value-aware for the same reason as Tick's guard: conflicting
                // versions must settle, not breed (audit 2026-07-27).
                var weigh = Weigh(checker, r, passed);
                if (weigh == Telling.Held) continue;
                if (weigh == Telling.New && askedVersion != null && !(askedToldThisRound ??= new HashSet<string>()).Add(askedVersion)) weigh = Telling.Quiet;


                var heard = new Rumor
                {
                    Content = r.Content, OriginId = r.OriginId, Summary = r.Summary,
                    Confidence = passed, Hops = r.Hops + 1, Sensitive = r.Sensitive,
                    Indelible = r.Indelible, OriginRung = r.OriginRung, ToldById = partnerId,
                };
                checker.Rumors.Add(heard);
                bool firstNaming = heard.NamesHim && (askedNamed ??= new HashSet<string>()).Add(r.TopicKey);
                string whyContra = $"what {partner.DisplayName} told me contradicts what the new owner said to my face";
                const string whyLeak = "I went asking, and I did not like the answer";
                if (weigh == Telling.Quiet)
                {
                    if (heard.OriginRung >= 4)
                        checker.Memory.Append(new MemoryEvent(now, "heard", System.Math.Clamp(passed * 0.8, 0.2, 0.85),
                            $"{partner.DisplayName} told me, when I asked: {r.Summary}"));
                    if (firstNaming) NamingReaches(checker, r, passed, whyContra, whyLeak);
                    if (heard.Indelible && heard.Confidence >= 0.95) checker.Knowledge.Learn(heard.Content);
                    continue;
                }
                checker.Memory.Append(new MemoryEvent(now, "heard",
                    System.Math.Clamp(passed * 0.8, 0.2, 0.85),
                    $"{partner.DisplayName} told me, when I asked: {r.Summary}"));

                var ev = new GossipEvent { FromId = partnerId, ToId = checkerId, Rumor = heard };
                if (firstNaming)
                {
                    var (contra, exposed) = NamingReaches(checker, r, passed, whyContra, whyLeak);
                    ev.Contradiction = contra;
                    ev.Exposure = exposed;
                }
                // A body heard of at certainty is hard knowledge, as in Tick, and
                // after the contradiction check for the same reason (the
                // independent check: asked about, it was held but never learned).
                if (heard.Indelible && heard.Confidence >= 0.95)
                    checker.Knowledge.Learn(heard.Content);
                events.Add(ev);
            }
            return events;
        }

        /// Does this NPC now carry a sensitive (night-life) rumor about the player? The
        /// player-facing signal that a secret has reached someone it shouldn't have.
        public bool KnowsSecret(string npcId) =>
            Get(npcId)?.Rumors.Any(r => r.Sensitive && r.Confidence >= MinConfidenceToShare) ?? false;

        /// A 0..1 "heat" reading: how convinced the most-convinced day-circle NPC is
        /// that the player leads a hidden life. DISTINCT stories corroborate — the
        /// noisy-or of an agent's best rumor per topic — so three half-believed
        /// sightings expose you where one never would, while retellings of the SAME
        /// story never stack. This is what makes carelessness (new witnesses every
        /// night) lethal and damage control (kill or discredit a story) meaningful.
        public double DayCircleHeat()
        {
            double max = 0;
            foreach (var a in _agents.Values)
            {
                if (a.Circle != "day") continue;
                // Heat is circulating TALK, and a leashed mouth cannot talk:
                // every spread path (Tick, Leads, CompareNotes) guards the
                // leash, and this read used to be the one side channel that
                // did not — a silenced witness still spawned Ellis and seeded
                // "somebody has been saying things" (audit 2026-07-27).
                //
                // EXCEPT A BODY, corrected 4 Aug — fourth site of one idea and
                // the last of them. Those spread paths do NOT hold an indelible
                // rumour, and this one did, so a hooked witness to a killing
                // contributed nothing to the heat while telling everybody they
                // met about it. The exemption is per-RUMOUR because that is
                // where the fact lives: the leash still hides everything else
                // this person holds.
                var bestPerTopic = new Dictionary<string, double>();
                foreach (var r in a.Rumors)
                    if (r.Sensitive && (!a.Leashed || r.Indelible)
                        && (!bestPerTopic.TryGetValue(r.TopicKey, out var b) || r.Confidence > b))
                        bestPerTopic[r.TopicKey] = r.Confidence;
                double doubt = 1.0;
                foreach (var c in bestPerTopic.Values) doubt *= 1.0 - c;
                double combined = 1.0 - doubt;
                if (combined > max) max = combined;
            }
            return max;
        }

        // ---- awareness: what the player can learn to act on ----

        /// Everyone currently carrying (and willing to spread) talk about the subject,
        /// strongest first — the leads the player works from to decide who to lean on.
        /// HIS NAME AND HIS ARRIVAL, the street's plain facts about him: never a
        /// lead, never his exposure, never what a hook is spent silencing (the
        /// port's independent check, 30 September: a hook could be spent on
        /// "Mickey's nephew has come" while a deed still showed).
        static bool PlainFactOfHim(Rumor r) => PlayerIdentity.IsNameStory(r) || DayOne.IsArrival(r);

        public List<Lead> Leads(string subject = "player")
        {
            var subj = subject.ToLowerInvariant();
            var list = new List<Lead>();
            foreach (var a in _agents.Values)
            {
                // A LEASH HOLDS EVERYTHING EXCEPT A BODY, and this guard used
                // to hold that too. Third site of one idea, found by grepping
                // for `Indelible` after fixing the second — `Tick` exempts an
                // indelible rumour from the leash and always has, and
                // `CompareNotes` was corrected an hour ago. This one silenced a
                // hooked witness completely, so a body they saw never became a
                // lead the player could work from, while the same witness would
                // volunteer it in ordinary conversation.
                //
                // AGENT-LEVEL RATHER THAN RUMOUR-LEVEL, which is why it hid:
                // the other two guards sit inside the loop where a per-rumour
                // exemption reads naturally, and this one skipped the person
                // before their rumours were ever looked at.
                bool leashed = a.Leashed && subj == "player";
                foreach (var r in a.Rumors)
                    // His name and his arrival are the street's plain facts, never a lead
                    // (the fourth review of 6ch; the port's review, 30 September, of the arrival).
                    if (r.Content.Subject == subj && r.Confidence >= MinConfidenceToShare && !PlainFactOfHim(r)
                        && (!leashed || r.Indelible)
                        && (!a.Suppressed.Contains(r.TopicKey) || r.Indelible))
                        list.Add(new Lead
                        {
                            HolderId = a.Id, HolderName = a.DisplayName, SourceId = r.OriginId,
                            TopicKey = r.TopicKey, Summary = r.Summary, Confidence = r.Confidence, Sensitive = r.Sensitive,
                        });
            }
            return list.OrderByDescending(l => l.Confidence).ToList();
        }

        /// How much of what the street holds about you came from YOU being
        /// seen, and how much from YOUR PEOPLE being seen.
        ///
        /// THE THIRD COMPETENCE BRICK, and it is not the shape it first looked
        /// like. The design note's example is *"do this one yourself because
        /// the lad would botch it and four people see your face instead of
        /// his"*, and the obvious build from that is a face-count — yours
        /// against your crew's.
        ///
        /// The game already collapses that distinction, and is right to. A
        /// witness to a runner's round files a fact whose SUBJECT is the
        /// player, and the sentence says so out loud: *"{runner} was working a
        /// {racket} round for Novak."* The street connects your people to you.
        /// That IS the premise, and a metric that separated them would be
        /// measuring a game this is not.
        ///
        /// WHAT ACTUALLY DIFFERS IS CONFIDENCE. A racket rumour lands at
        /// `0.45 + 0.35 * (1 - competence)`, so a capable runner produces a
        /// weak link back to you and a clumsy one a strong link. That mechanic
        /// has been running for weeks and nobody has ever seen it, which is
        /// rule 6 with the system already built.
        ///
        /// So the brick is the WEIGHT, not the count: how much of the case
        /// against you is your own face, against how much you delegated into
        /// existence. Delegation is not free and now it has a visible price.
        ///
        /// `viaOthers` decides which topics are somebody else's round. The
        /// caller passes it because Core must not learn the game's predicate
        /// spelling — `Empire` owns `racket_<id>_d<day>` and this owns the
        /// arithmetic. Null means "none of it was delegated", which is the
        /// honest answer for a campaign with no crew rather than a crash.
        public Exposure ExposureOf(string subject, Func<string, bool> viaOthers)
        {
            var e = new Exposure();
            var subj = (subject ?? "player").ToLowerInvariant();
            foreach (var a in _agents.Values)
            {
                if (a == null) continue;
                foreach (var r in a.Rumors)
                {
                    if (r == null || r.Content.Subject != subj || PlainFactOfHim(r)) continue;
                    bool theirs = viaOthers != null && viaOthers(r.Content.Predicate);
                    if (theirs) { e.Delegated++; e.DelegatedWeight += r.Confidence; }
                    else { e.Yours++; e.YoursWeight += r.Confidence; }
                }
            }
            return e;
        }

        /// The split, and the sentence a player reads.
        public struct Exposure
        {
            public int Yours, Delegated;
            public double YoursWeight, DelegatedWeight;
            public int Stories => Yours + Delegated;
            public double Weight => YoursWeight + DelegatedWeight;

            /// The share of the case against you that your own face put there.
            /// -1 when there is no case at all, because a share of zero is a
            /// legitimate reading — everything came from the crew — and must
            /// not be confused with nothing having happened.
            public double YoursShare => Weight <= 0 ? -1 : YoursWeight / Weight;

            /// WORDS, NOT A FIGURE — the legibility law the ledger screen obeys
            /// and states twice. A player never needs to see 0.62.
            ///
            /// The thresholds are not a measurement and do not pretend to be:
            /// they are the four ways a sentence can end, and each one is true
            /// of the range it names by construction. Nothing branches on them
            /// but the wording.
            public string Sentence()
            {
                if (Stories == 0) return "Nothing on the street points at you yet.";
                if (Delegated == 0)
                    return "Everything the street has on you, it got from seeing you.";
                if (Yours == 0)
                    return "Nothing the street has on you came from your own face. "
                         + "All of it came from watching your people work.";
                double s = YoursShare;
                if (s >= 0.75)
                    return "Most of what the street has on you, it got from seeing you — "
                         + "your people have cost you little.";
                if (s >= 0.45)
                    return "About half the case against you came from your own face, "
                         + "and half from watching your people work.";
                return "Most of the case against you was built by watching your people, "
                     + "not you. Handing work over has not made you invisible.";
            }
        }

        // ---- damage control: the player's verbs against the rumor mill ----

        public double BribeBase = 50, BribePerConfidence = 150, BribeGreedFloor = 0.3;
        public double IntimidateNerveCeiling = 0.6;
        // Doubt cools a story without erasing it — buying or scaring the holder is
        // the only way to fully kill a telling, which is what keeps money relevant.
        public double DiscreditFactor = 0.65;

        /// What it would cost, right now, to buy this NPC's silence on a topic (more
        /// entrenched talk costs more). 0 = they're not carrying it.
        public double BribePrice(string npcId, string topicKey)
        {
            var r = Get(npcId)?.Best(topicKey);
            return r == null ? 0 : BribeBase + BribePerConfidence * r.Confidence;
        }

        /// Pay an NPC to drop a rumor. A greedy enough NPC pockets it and goes quiet; a
        /// too-principled one is offended and starts saying you tried to buy their silence.
        /// `purses` is optional so every existing caller keeps working. Pass it
        /// and the money you hand over lands in their drawer instead of leaving
        /// the world (roadmap M13) — which means a bribed man is carrying cash
        /// he cannot account for, and can pay a debt with it next week.
        public DcResult Bribe(string npcId, string topicKey, double offer, GameTime now,
            PurseBook purses = null)
        {
            var n = Get(npcId);
            // A leashed NPC already complies — no money needed, no backfire possible
            // (the strong hook's protection guarantee).
            if (n != null && n.Leashed)
                return Dc(DcOutcome.AlreadyDenied, $"{n.DisplayName} is already yours. Save your money.");
            var r = n?.Best(topicKey);
            if (r == null) return Dc(DcOutcome.NoSuchRumor, $"{npcId} isn't carrying that.");
            if (r.Indelible)
                return Dc(DcOutcome.Indelible,
                    $"{n.DisplayName} looks at the money, and then at you, and does not take it.");
            double price = BribeBase + BribePerConfidence * r.Confidence;
            if (offer < price) return Dc(DcOutcome.CantAfford, $"They want more than {offer:0} to forget it.");

            if (n.Greed >= BribeGreedFloor)
            {
                Contain(n, topicKey);
                n.Loyalty = Math.Clamp(n.Loyalty + 0.05, 0, 1);
                purses?.Credit(npcId, (int)Math.Round(price), now.Day, n.DisplayName);
                n.Memory.Append(new MemoryEvent(now, "conversation", 0.5,
                    $"The new owner paid me to keep quiet about {Short(topicKey)}. Suits me."));
                return Dc(DcOutcome.Contained, $"{n.DisplayName} takes the money and lets it drop.");
            }
            var backfire = Backfire(n, "tried_bribe", $"the new owner tried to buy my silence about {Short(topicKey)}", now);
            return new DcResult { Outcome = DcOutcome.Backfired, NewRumor = backfire,
                Message = $"{n.DisplayName} won't be bought — and now they're talking about it." };
        }

        /// Lean on an NPC. The easily-cowed shut up (but resent it); the steady ones
        /// don't scare and now there's worse talk — that you threatened them.
        public DcResult Intimidate(string npcId, string topicKey, GameTime now)
        {
            var n = Get(npcId);
            // The leash outranks the threat — nothing left to scare out of them,
            // and no backfire possible.
            if (n != null && n.Leashed)
                return Dc(DcOutcome.AlreadyDenied, $"{n.DisplayName} already knows what you know. There is nothing left to threaten.");
            var r = n?.Best(topicKey);
            if (r == null) return Dc(DcOutcome.NoSuchRumor, $"{npcId} isn't carrying that.");
            // Threatening a witness to a killing is the one threat that cannot
            // work, because the thing you are threatening them with is exactly
            // the thing they already watched you do.
            if (r.Indelible)
                return Dc(DcOutcome.Indelible,
                    $"{n.DisplayName} has already seen what you do. There is nothing left to threaten them with.");

            if (n.Nerve <= IntimidateNerveCeiling)
            {
                Contain(n, topicKey);
                n.Loyalty = Math.Clamp(n.Loyalty - 0.2, 0, 1);
                n.Memory.Append(new MemoryEvent(now, "observation", 0.7,
                    $"The new owner warned me off talking about {Short(topicKey)}. Best I stay quiet."));
                return Dc(DcOutcome.Contained, $"{n.DisplayName} backs down, rattled.");
            }
            var backfire = Backfire(n, "threatened", $"the new owner threatened me over {Short(topicKey)}", now);
            return new DcResult { Outcome = DcOutcome.Backfired, NewRumor = backfire,
                Message = $"{n.DisplayName} doesn't scare — and now there's worse talk." };
        }

        /// Plant doubt about a specific story, cutting the confidence of every version of
        /// it across the network. Doesn't erase it, and the street only buys a denial
        /// ONCE per story — repeat denials are already priced in. That cap is what
        /// stops "deny everything daily" from being a complete defense: at some point
        /// a story must be killed at its holder, with money or muscle.
        public DcResult Discredit(string topicKey, string value, GameTime now)
        {
            // Refused BEFORE the once-per-story cap is spent, so a denial
            // wasted on a killing does not also burn the denial you might
            // legitimately have needed for something else on that topic.
            if (HoldsIndelible(topicKey, value))
                return new DcResult { Outcome = DcOutcome.Indelible, Affected = 0,
                    Message = "There is a body. No amount of denying makes it not be there." };
            // The cap is per STORY — and two values of one topic are two
            // stories. Keyed by topic alone, denying the warehouse version
            // burned the denial for the docks version too (audit 2026-07-27).
            // Old saves hold bare topic keys; those still read as denied.
            var capKey = value == null ? topicKey : topicKey + "=" + value.ToLowerInvariant();
            if (_discredited.Contains(topicKey) || !_discredited.Add(capKey))
                return new DcResult { Outcome = DcOutcome.AlreadyDenied, Affected = 0,
                    Message = "The street has already heard your denials about that; repeating them changes nothing." };
            var v = value?.ToLowerInvariant();
            int affected = 0;
            foreach (var a in _agents.Values)
                foreach (var r in a.Rumors)
                    if (r.TopicKey == topicKey && (v == null || r.Content.Value == v) && !r.Indelible)
                    { r.Confidence *= DiscreditFactor; affected++; }
            // A copy at NaN or an infinity is forgotten here too, indelible or not (town list 6bw).
            foreach (var a in _agents.Values) a.Rumors.RemoveAll(r => NotFinite(r.Confidence) || (r.Confidence < 0.03 && !r.Indelible));
            return new DcResult { Outcome = affected > 0 ? DcOutcome.Contained : DcOutcome.NoSuchRumor, Affected = affected,
                Message = affected > 0 ? $"Doubt spreads; {affected} telling(s) of it lose weight." : "No such story to discredit." };
        }
        readonly HashSet<string> _discredited = new HashSet<string>();

        /// Save-load surface for the once-per-story denial cap.
        public IEnumerable<string> DiscreditedTopics => _discredited;
        public bool IsDiscredited(string topicKey) => _discredited.Contains(topicKey);

        /// The strongest live lead an investigator could take to a magistrate:
        /// the best-confidence sensitive player rumor held by anyone who is not
        /// leashed, not bribed/scared quiet on that topic, and whose story has
        /// not been publicly discredited. This is what "managing the
        /// information landscape" cashes out to in Act III: drive this below
        /// testimony grade and Ellis's case is answerable WITHOUT taking her
        /// deflection deal (act3-draft.md answer 3, wired per audit 2026-07-27
        /// — before this, Deflected was the sole source of answerability).
        public double StrongestSurvivingPlayerLead()
        {
            double best = 0;
            foreach (var a in Agents)
            {
                foreach (var r in a.Rumors)
                {
                    if (r.Content.Subject != "player" || !r.Sensitive) continue;
                    // A body survives every one of these. It is the one lead
                    // that cannot be managed off the table, so no amount of
                    // information landscaping makes Ellis's case answerable
                    // once there is one.
                    if (r.Indelible) return Math.Max(best, r.Confidence);
                    if (a.Leashed) continue;
                    if (a.Suppressed.Contains(r.TopicKey)) continue;
                    if (_discredited.Contains(r.TopicKey)
                        || _discredited.Contains(r.TopicKey + "=" + (r.Content.Value ?? "").ToLowerInvariant())) continue;
                    if (r.Confidence > best) best = r.Confidence;
                }
            }
            return best;
        }
        public void RestoreDiscredited(IEnumerable<string> topics)
        {
            _discredited.Clear();
            if (topics != null) foreach (var t in topics) _discredited.Add(t);
        }

        /// Use a hook (design-doc §6.3): knowledge beats traits. A STRONG hook
        /// (criminal secret) leashes the target for good — nothing about the player
        /// leaves their lips again, and no backfire is possible; they know what you
        /// know. A WEAK hook (shameful secret) is one big favor: their strongest
        /// current story about you goes quiet, and the hook is spent. Either way
        /// they comply — and hate you a little for it.
        public DcResult UseHook(string npcId, Secret secret, GameTime now)
        {
            var n = Get(npcId);
            if (n == null || secret == null || secret.OwnerId != npcId || !secret.KnownToPlayer)
                return Dc(DcOutcome.NoSuchRumor, "You hold nothing on them.");

            if (secret.Strong)
            {
                if (n.Leashed) return Dc(DcOutcome.AlreadyDenied, "They already know what you know. They haven't forgotten.");
                n.Leashed = true;
                n.Loyalty = System.Math.Clamp(n.Loyalty - 0.3, 0, 1);
                n.Suspicion.Raise(0.1, "the new owner holds it over me");
                n.Memory.Append(new MemoryEvent(now, "observation", 0.95,
                    $"The new owner knows. Said it to my face: {secret.Summary} I keep my mouth shut now — about them, about everything."));
                return Dc(DcOutcome.Contained, $"{n.DisplayName} goes very still. Nothing about you will leave their lips again.");
            }

            if (secret.HookSpent)
                return Dc(DcOutcome.AlreadyDenied, "You already called that favor in. It doesn't work twice.");
            var strongest = n.Rumors.Where(r => r.Content.Subject == "player" && !n.Suppressed.Contains(r.TopicKey) && !PlainFactOfHim(r))
                .OrderByDescending(r => r.Confidence).FirstOrDefault();
            if (strongest == null)
                return Dc(DcOutcome.NoSuchRumor, "They're not carrying anything worth spending it on. Keep it.");
            secret.SpendWeak();
            Contain(n, strongest.TopicKey);
            n.Loyalty = System.Math.Clamp(n.Loyalty - 0.2, 0, 1);
            n.Memory.Append(new MemoryEvent(now, "observation", 0.85,
                $"The new owner reminded me about {secret.Summary} So I let the talk drop. Once. We're even now."));
            var done = Dc(DcOutcome.Contained, $"{n.DisplayName}'s face changes. That story dies with them — and you're even now.");
            done.ContainedTopic = strongest.TopicKey;
            return done;
        }
        // NOTE (§6.3 deferral): the strong hook's "protection from hostile acts" is
        // enforced for everything NPCs can currently do (spreading, backfires — see
        // the Leashed guards in Tick/Bribe/Intimidate). When M4.2 adds suspicion-
        // driven probe/verify/confront behaviors, leashed NPCs must be barred from
        // those escalations too.

        /// Rumors fade if nobody keeps them alive — the "lie low and let it cool" option.
        /// Call once per in-game hour; confidence decays on a multi-day half-life and
        /// spent rumors drop out entirely.
        public void Age(GameTime now)
        {
            if (_aged)
            {
                double hrs = (now.TotalMinutes - _lastAge.TotalMinutes) / 60.0;
                if (hrs > 0)
                {
                    double f = Math.Pow(0.5, hrs / RumorHalfLifeHours);
                    foreach (var a in _agents.Values)
                    {
                        // A body does not go cold the way a story does. Lying
                        // low is the answer to talk; it is not the answer to
                        // a corpse.
                        foreach (var r in a.Rumors) if (!r.Indelible) r.Confidence *= f;
                        // A copy at NaN or an infinity never fades and was
                        // never forgotten: it goes now, indelible or not (town
                        // list 6bw).
                        a.Rumors.RemoveAll(r => NotFinite(r.Confidence) || (r.Confidence < 0.03 && !r.Indelible));
                    }
                }
            }
            // Never back (the time-and-state sweep, 30 September: a late call
            // for eleven after one for noon set the clock back, and the hour
            // from eleven to noon faded twice).
            if (!_aged || now.TotalMinutes > _lastAge.TotalMinutes) _lastAge = now;
            _aged = true;
        }
        public double RumorHalfLifeHours = 96;
        GameTime _lastAge;
        bool _aged;

        /// Is anyone carrying this story as a FACT rather than a story?
        public bool HoldsIndelible(string topicKey, string value = null)
        {
            var v = value?.ToLowerInvariant();
            foreach (var a in _agents.Values)
                foreach (var r in a.Rumors)
                    // A copy at NaN or an infinity is not held (town list 6bw):
                    // a body at NaN stopped every denial of the story.
                    if (r.Indelible && !NotFinite(r.Confidence) && r.TopicKey == topicKey && (v == null || r.Content.Value == v))
                        return true;
            return false;
        }

        void Contain(Gossiper n, string topicKey)
        {
            n.Suppressed.Add(topicKey);
            foreach (var r in n.Rumors)
                if (r.TopicKey == topicKey && r.Confidence > 0.05 && !r.Indelible) r.Confidence = 0.05;
        }

        Rumor Backfire(Gossiper n, string predicate, string summary, GameTime now)
        {
            var fact = new Fact("player", predicate, "true");
            Rumor r = null;
            if (!n.Holds(fact.Subject + "." + fact.Predicate, "true"))
            {
                r = new Rumor { Content = fact, OriginId = n.Id, Summary = summary, Confidence = 0.9, Hops = 0, Sensitive = true };
                n.Rumors.Add(r);
            }
            n.Suspicion.Raise(0.1, "the new owner leaned on me");
            n.Loyalty = Math.Clamp(n.Loyalty - 0.15, 0, 1);
            n.Memory.Append(new MemoryEvent(now, "observation", 0.85, "I won't forget this: " + summary));
            return r ?? n.Best(fact.Subject + "." + fact.Predicate);
        }

        static string Short(string topicKey) => topicKey.Replace("player.", "").Replace('_', ' ');
        static DcResult Dc(DcOutcome o, string msg) => new DcResult { Outcome = o, Message = msg };
    }

    /// `Indelible`: the move was refused because the thing it aimed at is a
    /// body. Deliberately NOT NoSuchRumor — the story is very much alive, and
    /// telling the player it "died down on its own" would be the single most
    /// dishonest line the game could print.
    public enum DcOutcome { NoSuchRumor, CantAfford, Contained, Backfired, AlreadyDenied, Indelible }

    /// The result of a damage-control move: what happened, a line to show the player,
    /// any new rumor the move created (a backfire), and how many rumors it touched.
    public class DcResult
    {
        public DcOutcome Outcome;
        public string Message;
        public Rumor NewRumor;
        public int Affected;
        /// The topic a hook favor silenced — the mill picks its LIVE strongest,
        /// which may differ from what the player believed; callers sync belief off this.
        public string ContainedTopic;
    }

    /// A lead the player can act on: who is carrying talk about them, how sure they are,
    /// where it came from, and whether it touches the hidden life.
    public class Lead
    {
        public string HolderId, HolderName, SourceId, TopicKey, Summary;
        public double Confidence;
        public bool Sensitive;
    }
}
