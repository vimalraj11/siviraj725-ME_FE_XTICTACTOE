# XTicTacToe

React + Vite two-player Tic-Tac-Toe with a running score.

## Run

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
```

## How it works

- X starts; players take turns clicking empty cells.
- Wins are checked against the 8 lines in `src/utils/game.js`; the winning cells are highlighted.
- Scores show as "X: 0", "Draws: 0", "O: 0".
- "Restart Round" (shown as "Play Again" after a win) clears the board and keeps scores; "Reset All" also sets scores back to 0.

## Deploy (Vercel)

```bash
npx vercel --prod
```
