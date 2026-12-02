import { useGame } from "./GameContext.jsx";

export default function GameBoard() {
  const { score, moleIndex, whackMole, restartGame } = useGame();

  const holes = Array.from({ length: 9 });

  return (
    <section className="game">
      <h1>Whack a Mole</h1>

      <div className="game-controls">
        <p>Score: {score}</p>
        <button onClick={restartGame}>Restart</button>
      </div>

      <div className="game-board">
        {holes.map((_, index) => (
          <button
            className={index === moleIndex ? "hole mole" : "hole"}
            key={index}
            onClick={() => {
              if (index === moleIndex) {
                whackMole();
              }
            }}
          />
        ))}
      </div>
    </section>
  );
}
