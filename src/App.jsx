import { useState } from 'react'
import Board from './components/Board.jsx'
import Scoreboard from './components/Scoreboard.jsx'
import { emptyBoard, findWinner } from './utils/game.js'

const EMPTY_SCORES = { X: 0, O: 0, draws: 0 }

export default function App() {
  const [board, setBoard] = useState(emptyBoard)
  const [turn, setTurn] = useState('X')
  const [winner, setWinner] = useState(null)
  const [winningCells, setWinningCells] = useState([])
  const [isDraw, setIsDraw] = useState(false)
  const [scores, setScores] = useState(EMPTY_SCORES)

  const gameOver = Boolean(winner) || isDraw

  const handlePlay = (index) => {
    if (gameOver || board[index]) return

    const next = [...board]
    next[index] = turn
    setBoard(next)

    const result = findWinner(next)
    if (result) {
      setWinner(result.winner)
      setWinningCells(result.cells)
      setScores((prev) => ({ ...prev, [result.winner]: prev[result.winner] + 1 }))
    } else if (next.every(Boolean)) {
      setIsDraw(true)
      setScores((prev) => ({ ...prev, draws: prev.draws + 1 }))
    } else {
      setTurn(turn === 'X' ? 'O' : 'X')
    }
  }

  // Clears the board only; scores are kept.
  const restartRound = () => {
    setBoard(emptyBoard())
    setTurn('X')
    setWinner(null)
    setWinningCells([])
    setIsDraw(false)
  }

  const resetAll = () => {
    restartRound()
    setScores(EMPTY_SCORES)
  }

  let status = `Turn: ${turn}`
  if (winner) status = `Winner: ${winner}`
  else if (isDraw) status = "It's a draw!"

  return (
    <main className="app card">
      <h1 className="title">Tic-Tac-Toe</h1>

      <Scoreboard scores={scores} />

      <p className={`status${winner ? ' status-win' : ''}`} aria-live="polite">
        {status}
      </p>

      <Board board={board} winningCells={winningCells} disabled={gameOver} onPlay={handlePlay} />

      <div className="actions">
        <button type="button" className="btn btn-primary" onClick={restartRound}>
          {winner ? 'Play Again' : 'Restart Round'}
        </button>
        <button type="button" className="btn btn-outline" onClick={resetAll}>
          Reset All
        </button>
      </div>
    </main>
  )
}
