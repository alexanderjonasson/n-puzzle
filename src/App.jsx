import "./App.css";
import Board from "./components/Board";
import ControlPanel from "./components/ControlPanel";
import Stats from "./components/Stats";
import { useGame } from "./hooks/useGame";

function App() {
  const {
    size,
    difficulty,
    tiles,
    moves,
    elapsedSeconds,
    gameStarted,
    hasWon,
    movableIndices,
    bestResult,
    isNewBest,
    setDifficulty,
    changeSize,
    startGame,
    moveTile,
  } = useGame();

  return (
    <main className="app">
      <header className="intro">
        <h1>N-Puzzle</h1>
        <p>
          Slide the tiles back into order. Click a tile next to the gap, or use
          the arrow keys.
        </p>
      </header>

      <div className="game">
        <section className="board-area" aria-label="Puzzle">
          <Board
            tiles={tiles}
            size={size}
            movableIndices={movableIndices}
            isWon={hasWon}
            onTileClick={moveTile}
          />

          <Stats
            moves={moves}
            elapsedSeconds={elapsedSeconds}
            gameStarted={gameStarted}
            hasWon={hasWon}
            isNewBest={isNewBest}
          />
        </section>

        <ControlPanel
          size={size}
          difficulty={difficulty}
          gameStarted={gameStarted}
          bestResult={bestResult}
          onSizeChange={changeSize}
          onDifficultyChange={setDifficulty}
          onStart={startGame}
        />
      </div>
    </main>
  );
}

export default App;
