import { useState, useEffect } from 'react';

/*
0 1 2
3 4 5
6 7 8
*/

const winningState = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6]
];

export default function App() {
  const [board, setBoard] = useState(Array(9).fill(''));
  const [winningSide, setWinningSide] = useState('');
  const [isXTurn, setIsXTurn] = useState(true);

  function handleSquareOnClick(index) {
    if (board[index] === '') {
      let copyBoard = [...board];
      copyBoard[index] = isXTurn ? 'X' : 'O';
      setBoard(copyBoard);
      setIsXTurn(x => !x);
    }
  } 

  function handleRestart() {
    setBoard(Array(9).fill(''));
    setIsXTurn(true);
  }

  useEffect(() => {
    for (let i = 0; i < winningState.length; i++) {
      const [x, y, z] = winningState[i];
      if (board[x] !== '' && board[x] === board[y] && board[y] === board[z]) {
        setWinningSide(board[winningState[i][0]]);
        break;
      }
    }
  }, [board]);

  return (
    <div className="min-h-screen flex flex-cols items-center p-6">
      <div className="grid grid-cols-3">
        {[...Array(9).fill(0)].map((_, index) => (
          <button
            className="bg-gray border-solid"
            onClick={handleSquareOnClick}
          >
            {board[index]}
          </button>
        ))}
      </div>
    </div>
  );
}