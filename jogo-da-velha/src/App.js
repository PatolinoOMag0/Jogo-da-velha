import { useState } from "react";
import "./App.css";

function Square({ value, onSquareClick }) {
  let className = "square";
  if (value === "X") className += " square-x";
  if (value === "O") className += " square-o";

  return (
    <button className={className} onClick={onSquareClick}>
      {value}
    </button>
  );
}

function Board() {
  const [squares, setSquares] = useState(Array(9).fill(null));
  const [xIsNext, setXIsNext] = useState(true);

  // placar
  const [score, setScore] = useState({ x: 0, o: 0, empate: 0 });
  // flag pra saber se rodada terminou
  const [gameOver, setGameOver] = useState(false);

  function handleClick(i) {
    if (squares[i] || gameOver) return; // não joga depois do fim
    const nextSquares = squares.slice();
    nextSquares[i] = xIsNext ? "X" : "O";
    setSquares(nextSquares);
    setXIsNext(!xIsNext);

    const winner = calculateWinner(nextSquares);
    if (winner) {
      setGameOver(true);
      if (winner === "X") setScore((prev) => ({ ...prev, x: prev.x + 1 }));
      if (winner === "O") setScore((prev) => ({ ...prev, o: prev.o + 1 }));
    } else if (!nextSquares.includes(null)) {
      setGameOver(true);
      setScore((prev) => ({ ...prev, empate: prev.empate + 1 }));
    }
  }

  function handleReset() {
    setSquares(Array(9).fill(null));
    setXIsNext(true);
    setGameOver(false);
  }

  const winner = calculateWinner(squares);
  const isDraw = !winner && !squares.includes(null);

  let status;
  if (winner) {
    status = "Vencedor: " + winner;
  } else if (isDraw) {
    status = "Empate!";
  } else {
    status = "Próximo jogador: " + (xIsNext ? "X" : "O");
  }

  return (
    <div className="container">
      {/* bloco esquerdo: jogo */}
      <div className="game">
        <div className="status">{status}</div>

        <div className="board-row">
          <Square value={squares[0]} onSquareClick={() => handleClick(0)} />
          <Square value={squares[1]} onSquareClick={() => handleClick(1)} />
          <Square value={squares[2]} onSquareClick={() => handleClick(2)} />
        </div>
        <div className="board-row">
          <Square value={squares[3]} onSquareClick={() => handleClick(3)} />
          <Square value={squares[4]} onSquareClick={() => handleClick(4)} />
          <Square value={squares[5]} onSquareClick={() => handleClick(5)} />
        </div>
        <div className="board-row">
          <Square value={squares[6]} onSquareClick={() => handleClick(6)} />
          <Square value={squares[7]} onSquareClick={() => handleClick(7)} />
          <Square value={squares[8]} onSquareClick={() => handleClick(8)} />
        </div>

        <button className="reset-btn" onClick={handleReset}>
          Reiniciar jogo
        </button>
      </div>

      {/* bloco direito: placar */}
      <div className="scoreboard">
        <h2>Histórico</h2>
        <table>
          <thead>
            <tr>
              <th>Jogador</th>
              <th>Vitórias</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="x-color">X</td>
              <td>{score.x}</td>
            </tr>
            <tr>
              <td className="o-color">O</td>
              <td>{score.o}</td>
            </tr>
            <tr>
              <td>Empates</td>
              <td>{score.empate}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Board;

function calculateWinner(squares) {
  const lines = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];
  for (let line of lines) {
    const [a, b, c] = line;
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return squares[a];
    }
  }
  return null;
}
