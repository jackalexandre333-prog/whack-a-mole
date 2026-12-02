import { createContext, useContext, useState } from "react";

const GameContext = createContext();

export function GameProvider({ children }) {
  const [score, setScore] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [moleIndex, setMoleIndex] = useState(0);

  function playGame() {
    setScore(0);
    setMoleIndex(Math.floor(Math.random() * 9));
    setIsPlaying(true);
  }

  function whackMole() {
    setScore((prevScore) => prevScore + 1);
    setMoleIndex(Math.floor(Math.random() * 9));
  }

  function restartGame() {
    setIsPlaying(false);
  }

  return (
    <GameContext.Provider
      value={{
        score,
        isPlaying,
        moleIndex,
        playGame,
        whackMole,
        restartGame,
      }}
    >
      {children}
    </GameContext.Provider>
  );
}

export function useGame() {
  return useContext(GameContext);
}
