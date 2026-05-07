import React from 'react';

const ScoreBoard = ({ scores, xIsNext }) => {
  return (
    <div className="score-board">
      <div className={`score-card ${xIsNext ? 'active' : ''}`}>
        <span className="score-label">Player X</span>
        <span className="score-value score-x">{scores.x}</span>
      </div>
      <div className={`score-card ${!xIsNext ? 'active' : ''}`}>
        <span className="score-label">Player O</span>
        <span className="score-value score-o">{scores.o}</span>
      </div>
    </div>
  );
};

export default ScoreBoard;
