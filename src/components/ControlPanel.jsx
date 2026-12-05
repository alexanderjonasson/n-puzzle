import { formatTime } from "../utils/format";
import { SIZES } from "../utils/puzzle";

const DIFFICULTIES = ["easy", "medium", "hard"];

function OptionGroup({ label, options, value, format, onChange }) {
  return (
    <fieldset className="option-group">
      <legend>{label}</legend>

      <div className="options">
        {options.map((option) => (
          <button
            key={option}
            type="button"
            aria-pressed={option === value}
            onClick={() => onChange(option)}>
            {format(option)}
          </button>
        ))}
      </div>
    </fieldset>
  );
}

function ControlPanel({
  size,
  difficulty,
  gameStarted,
  bestResult,
  onSizeChange,
  onDifficultyChange,
  onStart,
}) {
  return (
    <aside className="control-panel" aria-label="Game settings">
      <OptionGroup
        label="Size"
        options={SIZES}
        value={size}
        format={(option) => `${option} × ${option}`}
        onChange={onSizeChange}
      />

      <OptionGroup
        label="Difficulty"
        options={DIFFICULTIES}
        value={difficulty}
        format={(option) => option[0].toUpperCase() + option.slice(1)}
        onChange={onDifficultyChange}
      />

      <button type="button" className="shuffle-button" onClick={onStart}>
        {gameStarted ? "Shuffle again" : "Shuffle"}
      </button>

      <p className="best">
        {bestResult
          ? `Your best on ${size} × ${size} ${difficulty}: ${bestResult.moves} moves in ${formatTime(bestResult.seconds)}.`
          : `No solved ${size} × ${size} ${difficulty} puzzle yet.`}
      </p>
    </aside>
  );
}

export default ControlPanel;
