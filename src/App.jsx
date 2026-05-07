import React, { useState, useEffect } from 'react';
import Board from './components/Board';
import ScoreBoard from './components/ScoreBoard';

function calculateWinner(squares) {
  const lines = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
    [0, 3, 6], [1, 4, 7], [2, 5, 8], // cols
    [0, 4, 8], [2, 4, 6]             // diagonals
  ];
  for (let i = 0; i < lines.length; i++) {
    const [a, b, c] = lines[i];
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return { winner: squares[a], line: lines[i] };
    }
  }
  return null;
}

function App() {
  const [squares, setSquares] = useState(Array(9).fill(null));
  const [xIsNext, setXIsNext] = useState(true);
  const [scores, setScores] = useState({ x: 0, o: 0 });
  const [status, setStatus] = useState("Player X's turn");
  const [winningLine, setWinningLine] = useState(null);

  const winInfo = calculateWinner(squares);
  const winner = winInfo ? winInfo.winner : null;
  const isDraw = !winner && squares.every((square) => square !== null);

  useEffect(() => {
    if (winner) {
      setStatus(`Winner: Player ${winner}`);
      setWinningLine(winInfo.line);
    } else if (isDraw) {
      setStatus('Draw!');
      setWinningLine(null);
    } else {
      setStatus(`Player ${xIsNext ? 'X' : 'O'}'s turn`);
      setWinningLine(null);
    }
  }, [squares, xIsNext, winner, isDraw]);

  useEffect(() => {
    if (winner) {
      setScores(prev => ({
        ...prev,
        [winner.toLowerCase()]: prev[winner.toLowerCase()] + 1
      }));
    }
  }, [winner]);

  const handleClick = (i) => {
    if (squares[i] || winner) {
      return;
    }
    const nextSquares = squares.slice();
    nextSquares[i] = xIsNext ? 'X' : 'O';
    setSquares(nextSquares);
    setXIsNext(!xIsNext);
  };

  const resetGame = () => {
    setSquares(Array(9).fill(null));
    setXIsNext(true);
    setWinningLine(null);
  };

  return (
    <div className="app-container">
      <h1 className="title">XOXO</h1>
      <p className="subtitle">The Ultimate Tic-Tac-Toe Experience</p>
      
      <ScoreBoard scores={scores} xIsNext={xIsNext} />
      
      <div className="status-message" style={{ color: winner === 'X' ? 'var(--x-color)' : winner === 'O' ? 'var(--o-color)' : isDraw ? 'var(--text-muted)' : 'var(--text-main)' }}>
        {status}
      </div>
      
      <Board squares={squares} onClick={handleClick} winningLine={winningLine} />
      
      <button className="reset-btn" onClick={resetGame}>
        Play Again
      </button>
    </div>
  );
}

export default App;
