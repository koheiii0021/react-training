"use client";

import { motion } from "motion/react";
import Link from "next/link";
import { useMemo, useState } from "react";

type Player = "black" | "white";
type Cell = Player | null;

const BOARD_SIZE = 8;
const directions: Array<[number, number]> = [
  [1, 0],
  [-1, 0],
  [0, 1],
  [0, -1],
  [1, 1],
  [1, -1],
  [-1, 1],
  [-1, -1],
];

const createInitialBoard = (): Cell[][] => {
  const board: Cell[][] = Array.from({ length: BOARD_SIZE }, () =>
    Array.from({ length: BOARD_SIZE }, () => null)
  );
  const mid = BOARD_SIZE / 2;
  board[mid - 1][mid - 1] = "white";
  board[mid][mid] = "white";
  board[mid - 1][mid] = "black";
  board[mid][mid - 1] = "black";
  return board;
};

const inBounds = (row: number, col: number) =>
  row >= 0 && row < BOARD_SIZE && col >= 0 && col < BOARD_SIZE;

const getFlips = (board: Cell[][], row: number, col: number, player: Player) => {
  if (board[row][col] !== null) return [];
  const flips: Array<[number, number]> = [];

  directions.forEach(([dr, dc]) => {
    let r = row + dr;
    let c = col + dc;
    const temp: Array<[number, number]> = [];

    while (inBounds(r, c) && board[r][c] && board[r][c] !== player) {
      temp.push([r, c]);
      r += dr;
      c += dc;
    }

    if (temp.length && inBounds(r, c) && board[r][c] === player) {
      flips.push(...temp);
    }
  });

  return flips;
};

const findValidMoves = (board: Cell[][], player: Player) => {
  const moves: Array<[number, number]> = [];
  for (let r = 0; r < BOARD_SIZE; r += 1) {
    for (let c = 0; c < BOARD_SIZE; c += 1) {
      if (board[r][c] === null && getFlips(board, r, c, player).length > 0) {
        moves.push([r, c]);
      }
    }
  }
  return moves;
};

const countPieces = (board: Cell[][]) => {
  let black = 0;
  let white = 0;
  board.forEach((row) => {
    row.forEach((cell) => {
      if (cell === "black") black += 1;
      if (cell === "white") white += 1;
    });
  });
  return { black, white };
};

const playerLabel = (player: Player) => (player === "black" ? "Black" : "White");

export default function Game() {
  const [board, setBoard] = useState<Cell[][]>(createInitialBoard());
  const [currentPlayer, setCurrentPlayer] = useState<Player>("black");
  const [gameOver, setGameOver] = useState(false);
  const [message, setMessage] = useState<string>("Black to move");

  const validMoves = useMemo(
    () => findValidMoves(board, currentPlayer),
    [board, currentPlayer]
  );
  const validMovesSet = useMemo(
    () => new Set(validMoves.map(([r, c]) => `${r}-${c}`)),
    [validMoves]
  );
  const { black, white } = useMemo(() => countPieces(board), [board]);

  const handleReset = () => {
    setBoard(createInitialBoard());
    setCurrentPlayer("black");
    setGameOver(false);
    setMessage("Black to move");
  };

  const handlePass = () => {
    if (gameOver) return;
    if (validMoves.length > 0) {
      setMessage("You still have valid moves");
      return;
    }

    const nextPlayer: Player = currentPlayer === "black" ? "white" : "black";
    const nextMoves = findValidMoves(board, nextPlayer);

    if (nextMoves.length === 0) {
      setMessage("No valid moves for either player. Game over.");
      setGameOver(true);
      return;
    }

    setCurrentPlayer(nextPlayer);
    setMessage(`${playerLabel(nextPlayer)} to move (previous turn passed)`);
  };

  const handleCellClick = (row: number, col: number) => {
    if (gameOver) return;

    const flips = getFlips(board, row, col, currentPlayer);
    if (flips.length === 0) return;

    const nextBoard = board.map((line, r) =>
      line.map((cell, c) => {
        if (r === row && c === col) return currentPlayer;
        if (flips.some(([fr, fc]) => fr === r && fc === c)) return currentPlayer;
        return cell;
      })
    );

    const nextPlayer: Player = currentPlayer === "black" ? "white" : "black";
    const nextPlayerMoves = findValidMoves(nextBoard, nextPlayer);

    if (nextPlayerMoves.length === 0) {
      const samePlayerMoves = findValidMoves(nextBoard, currentPlayer);

      setBoard(nextBoard);

      if (samePlayerMoves.length === 0) {
        setMessage("No valid moves for either player. Game over.");
        setGameOver(true);
      } else {
        setMessage(
          `${playerLabel(nextPlayer)} has no moves; ${playerLabel(
            currentPlayer
          )} goes again`
        );
      }
      return;
    }

    setBoard(nextBoard);
    setCurrentPlayer(nextPlayer);
    setMessage(`${playerLabel(nextPlayer)} to move`);
  };

  const isValidMove = (row: number, col: number) =>
    validMovesSet.has(`${row}-${col}`);

  const renderPiece = (cell: Cell) => {
    if (!cell) return null;
    const base = "w-8 h-8 rounded-full shadow-inner shadow-black/40 border";
    return (
      <div
        className={`${base} ${
          cell === "black"
            ? "bg-gray-900 border-gray-700"
            : "bg-gray-100 border-gray-300"
        }`}
      />
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="flex flex-col justify-center items-center h-screen gap-6"
    >
      <motion.h1
        className="font-bold text-4xl text-gray-500 drop-shadow-[0_2px_4px_rgba(0,0,0,0.25)]"
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        Othello
      </motion.h1>

      <div className="flex flex-col items-center gap-4">
        <div className="flex items-center gap-3">
          <span className="px-3 py-1 rounded-full bg-gray-200">
            Turn: {playerLabel(currentPlayer)}
          </span>
          <span className="px-3 py-1 rounded-full bg-gray-200">Black: {black}</span>
          <span className="px-3 py-1 rounded-full bg-gray-200">White: {white}</span>
        </div>

        <div className="grid grid-cols-8 gap-1 bg-emerald-700 p-3 rounded-xl shadow-lg">
          {board.map((row, r) =>
            row.map((cell, c) => (
              <button
                key={`${r}-${c}`}
                type="button"
                onClick={() => handleCellClick(r, c)}
                className={`relative w-12 h-12 bg-emerald-600 rounded-md shadow-inner border border-emerald-800 hover:brightness-110 transition ${
                  gameOver ? "cursor-not-allowed" : "cursor-pointer"
                }`}
              >
                {renderPiece(cell)}
                {isValidMove(r, c) && (
                  <span className="absolute inset-0 flex items-center justify-center">
                    <span className="w-3 h-3 rounded-full bg-white/60 mix-blend-screen" />
                  </span>
                )}
              </button>
            ))
          )}
        </div>

        <div className="flex items-center gap-3">
          <motion.button
            type="button"
            className="border-2 border-gray-400 px-3 py-2 rounded-lg bg-gray-300"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            onClick={handlePass}
          >
            Pass
          </motion.button>
          <motion.button
            type="button"
            className="border-2 border-gray-400 px-3 py-2 rounded-lg bg-gray-300"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleReset}
          >
            Reset
          </motion.button>
        </div>

        <div className="text-sm text-gray-600">
          {message}
          {gameOver ? " (Game over)" : ""}
        </div>
      </div>

      <motion.div
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.98 }}
        className="border px-3 py-1 rounded-lg bg-gray-200 flex-col mt-4"
      >
        <Link href="/">Homeへ</Link>
      </motion.div>
    </motion.div>
  );
}
