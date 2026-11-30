# Session log 07: Further improvement ideas

## Prompt

> What other improvements might be made?

## Response

Ideas only (no code changed), grouped by effort and tied to your learning goals.

**Quick wins (appeal, small code)**
- Win celebration when a winner is picked (short animation or confetti; respect reduced-motion).
- Undo last shot button on the Play page (the shot log already has the data).
- "Sunk" auto-hint: when a ship is marked sunk, tell the player which shot cells likely belong to it.
- Confirm dialog before "🏆 Winner" so a mis-tap does not end the game.
- Sound/haptics on hit, miss and sunk (`navigator.vibrate` on phones), with a mute toggle saved in localStorage.

**Stats and fun**
- Head-to-head record between two players on Setup ("Bryson 2 - 1 Tom").
- Shots-per-game or accuracy per player (needs the shot count saved with each game result).
- Win-rate bar or chart on the player page.

**Usability and polish**
- Make it an installable PWA (manifest + service worker) so it works offline like an app on a phone.
- Keep the screen awake while on the Play page (Wake Lock API).
- Landscape layout and larger text option for accessibility.
- Export/import game history as a JSON file (a backup, and good practice with files and localForage).

**Learning-goal features**
- API call: fetch a random "naval fact of the day" or fun quote for the Home page.
- Secrets: keep an API key in an environment variable (`.env`, `import.meta.env.VITE_...`) and learn why client-side keys are not truly secret.
- GraphQL: query a public GraphQL API (for example a public countries or ships API) to show, say, a flag/fact for each player or fleet.
- Cloud sync of results (Firebase/Supabase) so friends share one leaderboard.

**Code health**
- Fix the existing lint warnings (`useEffect` missing the `setTitle` dependency).
- Add a few tests for `getPlayerStreaks` and `getLeaderboard` with Vitest.
