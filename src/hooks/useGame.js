import { useEffect, useState } from "react";
import {
  createShuffledPuzzle,
  createSolvedTiles,
  getAdjacentIndices,
  getTileIndexForArrow,
  isBetterResult,
  isPuzzleSolved,
} from "../utils/puzzle";

const DEFAULT_SIZE = 3;
const BEST_RESULTS_KEY = "n-puzzle:best";

function readBestResults() {
  try {
    return JSON.parse(localStorage.getItem(BEST_RESULTS_KEY)) ?? {};
  } catch {
    return {};
  }
}

export function useGame() {
  const [size, setSize] = useState(DEFAULT_SIZE);
  const [difficulty, setDifficulty] = useState("easy");
  const [tiles, setTiles] = useState(() => createSolvedTiles(DEFAULT_SIZE));
  const [moves, setMoves] = useState(0);
  const [gameStarted, setGameStarted] = useState(false);
  const [startTime, setStartTime] = useState(null);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  // The difficulty can change mid-game, so the record goes to the one the
  // board was shuffled with
  const [playedDifficulty, setPlayedDifficulty] = useState(difficulty);
  const [bestResults, setBestResults] = useState(readBestResults);
  const [isNewBest, setIsNewBest] = useState(false);

  const isSolved = isPuzzleSolved(tiles);
  const hasWon = gameStarted && isSolved;
  const bestResult = bestResults[`${size}-${difficulty}`] ?? null;

  const movableIndices =
    gameStarted && !isSolved ? getAdjacentIndices(tiles.indexOf(null), size) : [];

  useEffect(() => {
    if (!gameStarted || isSolved || startTime === null) {
      return;
    }

    const interval = setInterval(() => {
      setElapsedSeconds(Math.floor((Date.now() - startTime) / 1000));
    }, 250);

    return () => clearInterval(interval);
  }, [gameStarted, isSolved, startTime]);

  // Re-subscribes every render so the handler always sees the current board
  useEffect(() => {
    function handleKeyDown(event) {
      if (event.altKey || event.ctrlKey || event.metaKey) return;

      const index = getTileIndexForArrow(tiles.indexOf(null), size, event.key);

      if (movableIndices.includes(index)) {
        event.preventDefault();
        moveTile(index);
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  });

  function resetGame(nextSize, nextTiles, started) {
    setSize(nextSize);
    setTiles(nextTiles);
    setMoves(0);
    setElapsedSeconds(0);
    setStartTime(started ? Date.now() : null);
    setGameStarted(started);
    setPlayedDifficulty(difficulty);
    setIsNewBest(false);
  }

  function startGame() {
    resetGame(size, createShuffledPuzzle(size, difficulty), true);
  }

  function changeSize(nextSize) {
    resetGame(nextSize, createSolvedTiles(nextSize), false);
  }

  function saveResult(result) {
    const key = `${size}-${playedDifficulty}`;

    if (!isBetterResult(result, bestResults[key])) return;

    const nextResults = { ...bestResults, [key]: result };
    setBestResults(nextResults);
    setIsNewBest(true);

    try {
      localStorage.setItem(BEST_RESULTS_KEY, JSON.stringify(nextResults));
    } catch {
      // Private mode or full storage: the record lasts until the page reloads
    }
  }

  function moveTile(index) {
    if (!movableIndices.includes(index)) {
      return;
    }

    const emptyIndex = tiles.indexOf(null);
    const newTiles = [...tiles];

    newTiles[emptyIndex] = tiles[index];
    newTiles[index] = null;

    // Saves the final time right at the winning move
    if (isPuzzleSolved(newTiles)) {
      const seconds = Math.floor((Date.now() - startTime) / 1000);
      setElapsedSeconds(seconds);
      saveResult({ moves: moves + 1, seconds });
    }

    setTiles(newTiles);
    setMoves((previous) => previous + 1);
  }

  return {
    size,
    difficulty,
    tiles,
    moves,
    elapsedSeconds,
    gameStarted,
    isSolved,
    hasWon,
    movableIndices,
    bestResult,
    isNewBest,
    setDifficulty,
    changeSize,
    startGame,
    moveTile,
  };
}
