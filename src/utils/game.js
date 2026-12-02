export const WIN_LINES = [
  [0, 1, 2], // first row
  [3, 4, 5], // second row
  [6, 7, 8], // third row
  [0, 3, 6], // first column
  [1, 4, 7], // second column
  [2, 5, 8], // third column
  [0, 4, 8], // diagonal
  [2, 4, 6], // diagonal
]

export const emptyBoard = () => Array(9).fill(null)

/** Returns { winner, cells } for a finished line, or null when nobody has won. */
export function findWinner(board) {
  for (const [a, b, c] of WIN_LINES) {
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return { winner: board[a], cells: [a, b, c] }
    }
  }
  return null
}
