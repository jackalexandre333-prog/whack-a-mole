import { useGame } from "./GameContext.jsx";
import Welcome from "./Welcome.jsx";
import GameBoard from "./GameBoard.jsx";

export default function App() {
  const { isPlaying } = useGame();

  return <>{isPlaying ? <GameBoard /> : <Welcome />}</>;
}
