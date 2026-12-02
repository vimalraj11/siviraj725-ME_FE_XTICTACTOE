export default function Board({ board, winningCells, disabled, onPlay }) {
  return (
    <div className="board">
      {board.map((value, i) => {
        const classes = ['cell']
        if (value) classes.push(`cell-${value.toLowerCase()}`)
        if (winningCells.includes(i)) classes.push('cell-win')

        return (
          <button
            key={i}
            type="button"
            className={classes.join(' ')}
            onClick={() => onPlay(i)}
            disabled={disabled || Boolean(value)}
            aria-label={value ? `Cell ${i + 1}: ${value}` : `Cell ${i + 1}: empty`}
          >
            {value}
          </button>
        )
      })}
    </div>
  )
}
