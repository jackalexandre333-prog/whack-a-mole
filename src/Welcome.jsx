import { useGame } from "./GameContext.jsx";

export default function Welcome() {
  const { playGame } = useGame();

  return (
    <section className="welcome">
      <h1>Whack-a-Mole</h1>
      <p>Click the mole whenever it appears to earn points!</p>
      <button onClick={playGame}>Play</button>
    </section>
  );
}
