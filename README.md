# MiniGameZ
 
Quick games, one app. MiniGameZ is an Android app built with Expo and React Native that bundles four short games for two-to-five-minute breaks, and keeps your stats on your phone.
 
Built for CPRG 303 (Mobile Application Development) at SAIT.
 
## Features
 
| Game | How it works | What's saved |
| --- | --- | --- |
| **Wordle** | Guess the five-letter word in six tries. Green = right spot, yellow = in the word. | Games played, games won |
| **Reaction** | Wait for green, then tap as fast as you can. Tapping early shows "Too early!" | Rounds played, best time, last 10 times |
| **Memory** | Flip cards to match all eight pairs in as few moves as possible. | Games won, fewest moves |
| **Trivia** | Ten random multiple-choice questions per round. | Rounds played, best score |
 
The rest of the app:
 
- **Stats tab:** totals across all games, favourite (most-played) game, and a breakdown per game. It reloads every time you open it.
- **Profile:** username (at least 3 characters), favourite game and a short bio, saved on the device.
- **Settings:** light, dark or system theme, reset stats per game or all at once, reset profile, and an About section.
 
All data stays on the device. There are no accounts and no server.
 
## Tech stack
 
- [Expo](https://expo.dev) SDK 58 (managed workflow)
- React Native 0.88 with TypeScript
- [Expo Router](https://docs.expo.dev/router/introduction/) for file-based navigation (tabs + stacks)
- [AsyncStorage](https://react-native-async-storage.github.io/async-storage/) for local data
- React Context for the app-wide theme
 
## Getting started
 
You need [Node.js](https://nodejs.org) (LTS) and either an Android phone with [Expo Go](https://expo.dev/go) (SDK 58) or an Android emulator.
 
```bash
git clone https://github.com/M3LTY0/MiniGameZ.git
cd MiniGameZ
npm install
npx expo start
```
 
Then scan the QR code with Expo Go, or press `a` to open the Android emulator. If your phone can't reach your computer on the same Wi-Fi, try `npx expo start --tunnel`.
 
### Useful commands
 
```bash
npx expo lint      # lint
npx tsc --noEmit   # type check
```
 
## Project structure
 
```
src/
├── app/                    # Screens (Expo Router: every file is a route)
│   ├── _layout.tsx         # Root stack + theme provider
│   ├── index.tsx           # Redirects to the Games tab
│   ├── (tabs)/
│   │   ├── games.tsx       # Game picker
│   │   ├── stats.tsx       # Stats across all games
│   │   └── profile/        # Profile + Settings (stack)
│   └── game/[id].tsx       # One dynamic route that renders any game by id
├── components/             # The four game screens
├── context/ThemeContext.tsx
├── data/triviaQuestions.ts
└── lib/                    # Storage helpers: game stats, profile, settings
```
 
Adding a game means one component in `components/` plus one `case` in `game/[id].tsx`.
 
## How data is stored
 
Each game saves a small JSON object under its own AsyncStorage key through `src/lib/storage.ts`:
 
| Key | Shape |
| --- | --- |
| `wordle` | `{ played, won }` |
| `reaction` | `{ played, bestTime, times[] }` |
| `memory` | `{ played, bestMoves }` |
| `trivia` | `{ played, bestScore }` |
 
The profile and theme choice are saved under `profile` and `themePreference`. AsyncStorage isn't encrypted, so the app only stores scores and preferences, never sensitive data.
 
## Architecture decisions
 
Recorded in the [MiniGameZ-ADR](https://github.com/M3LTY0/MiniGameZ-ADR) repo:
 
1. React Native + Expo as the framework
2. Expo Router for navigation
3. No special hardware: touchscreen only, no permissions
4. AsyncStorage for local data
 
## Team
 
| Member | Main contributions |
| --- | --- |
| Jeremiah (Jerry) Lewu | Project setup, navigation, Reaction game, local storage, Stats tab, Settings and theme, ADRs |
| Braden Ouellet | Wordle, Memory and Trivia games, Games screen |
| Adil Khan | Profile screen |
| [Member 4] | [Contributions] |
 
## Credits
 
- Trivia questions from [Open Trivia DB](https://opentdb.com), licensed under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)
- Wordle game concept by The New York Times
- Project started from the `create-expo-app` template; default Expo icons and splash screen
 
