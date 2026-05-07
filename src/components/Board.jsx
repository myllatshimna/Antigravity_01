import React from 'react';
import Square from './Square';

const Board = ({ squares, onClick, winningLine }) => {
  return (
    <div className="board">
      {squares.map((square, i) => (
        <Square
          key={i}
          value={square}
          onClick={() => onClick(i)}
          isWinningSquare={winningLine && winningLine.includes(i)}
        />
      ))}
    </div>
  );
};

export default Board;
