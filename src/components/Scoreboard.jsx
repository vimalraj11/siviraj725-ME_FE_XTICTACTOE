export default function Scoreboard({ scores }) {
  return (
    <div className="scores">
      <div className="score score-x">X: {scores.X}</div>
      <div className="score score-draw">Draws: {scores.draws}</div>
      <div className="score score-o">O: {scores.O}</div>
    </div>
  )
}
