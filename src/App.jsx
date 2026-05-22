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
    if (winningSide === '' && board[index] === '') {
      let copyBoard = [...board];
      copyBoard[index] = isXTurn ? 'X' : 'O';
      setBoard(copyBoard);
      setIsXTurn(x => !x);
    }
  } 

  function handleRestart() {
    setBoard(Array(9).fill(''));
    setIsXTurn(true);
    setWinningSide('');
  }

  useEffect(() => {
    for (let i = 0; i < winningState.length; i++) {
      const [x, y, z] = winningState[i];
      if (board[x] !== '' && board[x] === board[y] && board[y] === board[z]) {
        setWinningSide(board[x]);
        break;
      }
    }
  }, [board]);

  return (
    <div className="min-h-screen flex flex-col items-center pt-20 gap-6">
      <p className="font-bold text-xl">
        {winningSide ? `Player ${winningSide} wins!` : isXTurn ? "Player X's turn" : "Player O's turn"}
      </p>
      <div className="grid grid-cols-3">
        {[...Array(9).fill(0)].map((_, index) => (
          <button
            key={index}
            className="btn-lg p-5 bg-gray-200 border hover:bg-gray-300 hover:cursor-pointer w-20 h-20 font-bold"
            onClick={() => handleSquareOnClick(index)}
          >
            {board[index]}
          </button>
        ))}
      </div>
      <button 
        className="btn-lg bg-blue-300 rounded-2xl font-bold p-6 shadow-xl border-2 w-40 h-20 hover:bg-blue-400 hover:cursor-pointer"
        onClick={handleRestart}
      >
        Restart
      </button>
    </div>
  );
}