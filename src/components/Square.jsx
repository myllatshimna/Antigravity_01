import React from 'react';

const Square = ({ value, onClick, isWinningSquare }) => {
  const className = `square ${value ? value.toLowerCase() : ''} ${
    isWinningSquare ? 'winning-square' : ''
  }`;

  return (
    <div className={className} onClick={onClick}>
      {value}
    </div>
  );
};

export default Square;
