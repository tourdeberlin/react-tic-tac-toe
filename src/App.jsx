import { useState } from "react";
import "./App.css";
import GameBoard from "./components/GameBoard";

function isWinner(board) {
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

  for (const [a, b, c] of lines) {
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return board[a];
    }
  }
  return null;
}

function App() {
  const initialBoard = Array(9).fill(null);
  const [board, setBoard] = useState(initialBoard);
  const [isXNext, setIsXNext] = useState(true);
  const [history, setHistory] = useState([]);
  const [currentMove, setCurrentMove] = useState(0);

  const winner = isWinner(board);

  const handleClick = (index) => {
    const nextBoard = [...board];
    if (isWinner(nextBoard) || board[index]) return;

    nextBoard[index] = isXNext ? "X" : "O";
    setIsXNext(!isXNext);
    setBoard(nextBoard);

    const newHistory = [...history.slice(0, currentMove), nextBoard];
    setHistory(newHistory);
    setCurrentMove((prev) => prev + 1);
  };

  function resetGame() {
    setBoard(initialBoard);
    setIsXNext(true);
    setCurrentMove(0);
    setHistory([]);
  }

  function jumpToMove(move) {
    if (currentMove === move + 1) return;

    const nextBoard = history[move];
    setBoard(nextBoard); 
    setCurrentMove(move + 1);

    if (move !== currentMove) {
      const whoIsNext = move % 2 !== 0 && true;
      setIsXNext(whoIsNext);
    }
  }

  return (
    <>
      <h1>Крестики-нолики</h1>
      <div className="game">
        <div className="left-part">
          {winner ? (
            <p className="game-status">Победитель: {winner} </p>
          ) : (
            <p className="game-status">Next Player: {isXNext ? "X" : "O"}</p>
          )}

          <GameBoard squares={board} onClick={handleClick} />
        </div>

        <div className="right-part">
          <ol className="game-history">
            <li>
              <button onClick={resetGame}>Go to game start</button>
            </li>
            {history.map((_, id) => (
              <li key={id}>
                <button onClick={() => jumpToMove(id)}>
                  Go to {`move #${id + 1}`}
                </button>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </>
  );
}

export default App;