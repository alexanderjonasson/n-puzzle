import { formatTime } from "../utils/format";

function getStatusText({ moves, elapsedSeconds, gameStarted, hasWon, isNewBest }) {
  if (!gameStarted) return "Press Shuffle to start.";
  if (!hasWon) return "";

  const solved = `Solved in ${moves} moves and ${formatTime(elapsedSeconds)}.`;
  return isNewBest ? `${solved} That's your best yet.` : solved;
}

function Stats(props) {
  const { moves, elapsedSeconds, hasWon } = props;

  return (
    <div className="readout">
      <p className="counters">
        <span>{moves === 1 ? "1 move" : `${moves} moves`}</span>
        <span>{formatTime(elapsedSeconds)}</span>
      </p>

      <p className={`status ${hasWon ? "status-won" : ""}`} role="status">
        {getStatusText(props)}
      </p>
    </div>
  );
}

export default Stats;
