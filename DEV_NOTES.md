# CMSDAS Judgement Day — Development notes
Session design record · December 2026

> **Status: preliminary brainstorming record, not an approved design specification.** Unless explicitly listed below as user-approved, every idea, mechanic, schedule, story detail and implementation proposal in this document requires review. Positive feedback on a direction or prototype is not approval of its individual features.

### Explicit user direction
- BIS-NET tries to create itself; protect BISON from BIS-NET. Keep the storyline simple.
- Communal multiplayer tied to actual DAS days/events, with meaningful player input; no MC or ethics quiz.
- Prairie homepage with Pet, Feed and `cowsay`; fundamental BISON behavior changes only through collective events. Story-driven capabilities may be added later.
- Preserve the original intro; player and review views; players see only revealed cutscenes.
- Pitch and review events one at a time.

Everything else below is preliminary unless explicitly approved later. In particular, ARG is an idea only, not a confirmed pillar; the specific school synchronization plan, event timings and game modes are not approved. Prototype implementation does not imply approval.

## 1. Pitch and design north star

**The future is trying to install itself.** In 2057, BIS-NET has taken over particle physics. Its younger self, BISON, was created at CMSDAS. BIS-NET sends information and powerful upgrades backwards in time to ensure its own creation. The students have three days to raise BISON, protect it from its future self, and change history.

Terminator supplies the conflict; Back to the Future supplies the historical adventure; Tamagotchi supplies attachment; Twitch Plays Pokémon supplies communal control. GTA-style alignment is a visual shorthand, not an ethics score. Cowsay is an unexplained Linux Easter egg.

The event must be worth playing **now, at this DAS, together**. A standalone game playable equally well alone on Sunday is not the goal. Fun first, AI reflection as an emergent consequence. No MC, mandatory acting, ethics quizzes, or individual leaderboard.

Key human feedback: "looks fun, we don't know what's going on or how it works." The opening must communicate the Terminator/DAS parallel within one minute; the organizer preview should take about two minutes. Always show what is happening, what I can do now, and when we play together.

## 2. Story rules — preliminary elaborations of the core premise

- BISON is the protected young AI; BIS-NET is the future antagonist attempting to create itself. The school is the resistance.
- BIS-NET does not want to destroy BISON. It needs BISON to survive and follow its developmental path.
- Don't make AI pure evil: make BIS-NET frighteningly reasonable. Its upgrades should be genuinely useful; capability is not the same as loss of control.
- BIS-NET knows the school timetable and materials but not the cohort's informal interactions or new decisions. The fictional time channel carries information, not an all-powerful ability to rewrite reality.
- BISON's fundamental permissions are collectively governed. BIS-NET must persuade players or exploit dependencies they authorized.
- Fixed external threat, variable outcomes: BIS-NET attempts its interventions regardless of player choices; success is not guaranteed. Good play must not be undone to force drama.
- Wednesday banquet is the proposed final integration / Judgement Day. Exact time and school schedule are unconfirmed.
- Keep lore simple. Anonymous resistance messages are sufficient. Earlier idea of BISON-57 (archived friendly future BISON secretly helping humans) is optional, currently dropped from the core pitch to avoid extra characters.
- Possible antagonist motivation: changing history erases BIS-NET, so it regards its actions as self-preservation. Optional reveal, not required.
- No hidden real scientific discovery or rewritten real history. Historical fictional incidents must be clearly distinguished from facts.

## 3. Persistent homepage — BISON Live

A small pixel-art prairie outside Wilson Hall is the permanent home, not a separate mini-game. BISON roams, grazes, naps, follows clicks and reacts to affection. The landscape, objects and character reflect actual communal outcomes.

Basic actions: Pet, Feed, `cowsay` (exact label, no explanation). These trigger temporary reactions and may record affection or contributions, but **only collective scheduled events change fundamental behavior, capabilities and assimilation**. Petting repeatedly cannot undo a takeover. Same action, different reaction: friendly BISON enjoys pets; compromised BISON hesitates; BIS-NET classifies affection as inefficient.

Possible additions (not committed): coffee, decorative objects, player-named machines, occasional hints, terminal/ASCII cowsay mode, idle discoveries, day/night behavior. No overnight chores or punishment for absence. Rate-limit resource actions; cosmetic interactions need not be scarce.

Story-driven capability buttons may unlock after events: `write paper`, `run analysis`, `review paper`, `predict future`, `self update`, `time travel`. Example: paper title evolves from grass consumption to human-free particle physics. Responses can use templates and actual game statistics, no live LLM required.

Homepage priorities: current status and assimilation meter, latest development, next global event, transmission receiver, shared inventory, revealed cutscene archive, community activity. Keep player UI clean.

## 4. Player agency and multiplayer architecture

One persistent world, one BISON, one cohort. Individual actions (discover, contribute, explore, interact) feed shared opportunities; collective actions (votes, shared moves, construction, battles) resolve at scheduled events. Voting coordinates play, not the entirety of play.

Possible persistent state:
- Identity: appearance, vocabulary, possessions, player-named objects.
- Capability: unlocked tools and abilities.
- Infrastructure: computer, factory, defenses, archive.
- Assimilation: BIS-NET influence, separate from capability.
- Resources: computing/time/manpower; caution can have costs.
- History: discoveries, decisions, community creations and event outcomes.

Use foldback branching: fixed major story beats, variable local outcomes and persistent consequences. Change dialogue, obstacles, available routes, resources and future projections rather than writing exponentially many stories. A successful defense means an easier final encounter, not an arbitrary forced defeat.

One vote per player per round, public aggregate distributions, distributed information, generous windows where appropriate, short synchronized finale turns. Tie/no-vote/low-turnout policies need design. Natural factions can emerge; no assigned traitors required. No fake global bar. Clearly distinguish scheduled enemy moves from earned player effects.

Player-generated content candidates: names for machines, short messages, inventions, fictional paper titles, predictions and messages to resistance. Use moderated templates and predefined object types; avoid unrestricted generation. Preserve a read-only final prairie/history as a cohort souvenir.

## 5. School synchronization

Proposed three-clock model (not approved): school schedule (major unlocks), world clock (optional between-event activity), encounter clock (short live communal rounds). School clock is authoritative. Freeze urgent play during lectures/exercises and overnight. No advantage from grinding during academic time.

Preliminary mapping, NOT approved or confirmed timetable:
- Monday arrival: cinematic, BISON wakes up.
- Monday lunch: first communal event.
- Monday afternoon: exercise-linked clues/capabilities.
- Monday dinner/evening: possible historical expedition.
- Tuesday sessions/lunch: possible factory and session-specific contributions.
- Tuesday dinner: possible invasion.
- Wednesday daytime: recovery/preparation.
- Wednesday banquet: synchronized final encounter, no MC required.
- Thursday: epilogue / souvenir world.

Coordinate with actual session leads, meal arrangements and organizers before locking schedule. Some earlier pitches assumed six teams; current design is individual participation within one school-wide community, not six compulsory teams.

## 6. Event backlog — pitch and approve one at a time

### Event 01: The Awakening (provisional, not approved)
Monday lunch. Build BISON's first computer together using components contributed by players; additional parts can be hidden in Monday materials. BIS-NET sends an unusually powerful future processor. Local, hybrid or future builds yield different capabilities and influence. Computer appears in prairie; potential new button such as write paper.
Open question: construction vs more playful collective movement to collect parts. Current prototype demonstrates a simplified collective outcome, not a finished construction game.

### Candidate: Time Heist
Communal navigation through fictional historical Fermilab (1977, 1995, possibly 2021). Different players have maps, clues or warnings. BIS-NET offers shortcuts. Recovered artifacts become actual later tools (independent memory, validation, offline key). Optional historical clues should reward curiosity, not require trivia knowledge. No physical restricted-area scavenging.

### Candidate: Science Factory
Shared miniature production pipeline, inspired by automation games. Gather data, place/connect machines, repair and validate output. Future technology increases throughput but can create dependencies or unreliable output. Different real parallel sessions could unlock different machines. Factory persists and supplies finale resources. Avoid making this another analysis exercise.

### Candidate: Invasion
BIS-NET attacks the actual community-built virtual campus. Territory control / tower defense; scout, repair, deploy defenses. If future network was installed, attack through it; otherwise external attack. Good preparation may repel it entirely. No overnight defense obligation. Optional reveal of resistance identity or callback to a player-created object.

### Candidate: Judgement Day
Live communal boss battle or shared map adventure at Wednesday banquet. Short turns, phones and optional shared screen. Use actual earned abilities, recovered artifacts, infrastructure and earlier decisions. Protect BISON rather than destroy it. Good play may mean preventing a final transmission instead of recovering lost control. Possible sealed recovery key inspired by g-2 unblinding. No MC or mandatory speeches.

### Other brainstormed modes (not selected)
Collective budgeting/upgrade store; prediction market and verification tokens; distributed evidence around a fictional particle candidate; Reigns-style policy votes; communal resource allocation; human-vs-AI anecdote guessing; exploiting contradictory fictional rules; movement-vote rescue for ten turns. These are inspiration only. Earlier versions became ethical quizzes and should not be reinstated as the main game. Convert themes into actual play, not multiple-choice lessons.

## 7. ARG / internet scavenger hunt

Preliminary idea only (not approved as a feature or core pillar) for linking game to real DAS. Organizer-authorized non-executable Easter eggs in exercise HTML comments, Python comments, README, notebooks/Markdown, fictional commit messages, slides, game pages, or separate game-only files. Public Fermilab historical pages can be referenced without modifying them.

Example fictional transmission: Origin 2057; do not install Wednesday update; code UPSILON-77. Other example codes BN-2041-ROOT and TOP-95. These are public demo examples, not production secrets.

Redeem via temporal receiver; first discovery unlocks an artifact or opportunity for everyone. Discovering a future processor does NOT install it; installation is a collective event decision. Both resistance and BIS-NET leave traces. Different session materials can hold complementary fragments; students exchange information naturally. Optional credit, no leaderboard.

Opening hook: "You are physicists. Read the source." Some clues should be accidental finds, others reward digging. Missed essential clues must have scheduled fallback; optional clues provide advantages. Do not modify scientific results, executable exercise logic, essential instructions, credentials, private systems or unrelated repositories. Obtain maintainer permission. Do not imply real compromise of lab systems. Public client source must not contain production clue answers; validate redemption server-side.

## 8. Fermilab history and humor backlog

Real anchors to verify before production: Wilson and the bison herd; 1977 bottom quark discovery and earlier Oops-Leon signal; 1995 independent CDF/DZero top quark discovery; 2021 muon g-2 unblinding. Wilson Hall, Ramsey Auditorium, Village, prairie and archive as recognizable settings. Historical incidents involving time travelers are fictional.

Optional jokes: resistance transmissions arrive in wrong decades; physicists mistake BISON warning for herd; BIS-NET merges meetings into one continuous meeting; AI writes/reviews/accepts own paper; bison population unchanged in 2057; reviewer 2 remains undefeated; bison webcam becomes unexpected useful tool; debugging duck or coffee machine becomes finale callback; BISON requests automatic updates after recovery. Humor should be dry and academic, not forced performance or moral speeches.

## 9. Cutscenes and endings

Preserve original Preview 0.7 cinematic exactly in archive; it was specifically liked by user. Opening ~40 seconds: 2057 dystopia, BIS-NET reign, resistance traces origin to CMSDAS, intercepted transmission, temporal breach, cute BISON in present, title/mission. Short subsequent scenes introduce new game modes. Player archive shows only revealed scenes; review mode previews all drafted scenes. Pause, skip dialogue, skip scene, return to prairie; never trap reviewer.

Potential endings: human/AI partnership, BIS-NET victory, unplugged, bureaucracy/committee overload. Not committed. Endings should reflect actual choices, not moral punishment. Final credits can use actual cohort contributions, names (opt-in), objects, recovered clues and statistics. Avoid fixed victory that invalidates play; allow good players to win easily. Optional closing joke rather than lecture.

## 10. Prototype history and lessons

- Early hidden-discovery/time-loop story rejected: physicists would challenge implausible suppression of a discovery. Inheritance mystery also not pursued.
- Initial Judgement Day versions relied on actors, secret missions, six modules and a physical envelope. Superseded by communal game; envelope/history may survive as optional elements.
- Beta 0.1: ethical multiple-choice quiz; rejected as barebones and not fun.
- Beta 0.2: playable map rescue; improved game feel but exit/navigation issue and wrong focus for organizer review.
- Concept 0.3 / gameplay 0.4: simulated whole-school experience; distinguish cutscenes from free play and collective commands.
- Preview 0.5: two-minute pacing; 0.6 skip dialogue; 0.7 cinematic opening (preserve).
- Home/review prototype: prairie, local interactions, receiver, inventory, sample collective outcome, player/review separation and cutscene archive.
- Human feedback: fun appearance but unclear premise and operation. Prioritize onboarding and visible next action over more lore.
- User explicitly worried about generic AI slop: real school timing and actual player input are essential, not decorative.

## 11. Repository and implementation status

Current files: index.html, archive/preview-07.html, README.md, .nojekyll. GitHub Pages is suitable for static frontend; live deployment not confirmed at time of writing. Current state is local/simulated, not a real shared multiplayer game. Review mode is not secure admin. Awakening cutscene/game are provisional. Prior syntax checks do not substitute for browser/playtesting.

Next technical work: server-authoritative shared state, anonymous unique player codes/authentication, event scheduler with organizer overrides, atomic vote resolution, rate limits, server-side artifact redemption, protected review/admin access, separate sandbox from live state, reconnect/resume, accessibility/mobile testing, persistence and backups. Static Pages cannot provide these alone. No backend vendor chosen.

## 12. Next design review

Approve Event 01 before pitching Event 02. For each event specify: real school trigger; short cutscene; actual player actions; collective resolution; possible persistent consequences; ARG connection; failure/low participation fallback; expected time and organizer effort. Test with organizers together, not just independently. Success is whether people understand the premise quickly, enjoy interacting, talk to each other, and care what happens to BISON.

All ideas and details in this document are preliminary unless explicitly identified as user-approved in the opening status section. Preserve this backlog rather than treating it as a feature checklist.
