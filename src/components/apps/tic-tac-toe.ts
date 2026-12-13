type Player = "X" | "O";
export type TicCell = Player | null;

interface TicTacToeResult {
  winner: Player | null;
  line: number[];
}

const ticTacToeWins = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6]
];

export function getTicTacToeResult(board: TicCell[]): TicTacToeResult {
  for (const line of ticTacToeWins) {
    const [a, b, c] = line;
    const winner = board[a];

    if (winner && winner === board[b] && winner === board[c]) {
      return { winner, line };
    }
  }

  return { winner: null, line: [] };
}

function minimax(board: TicCell[], turn: Player, depth: number): number {
  const { winner } = getTicTacToeResult(board);
  if (winner === "O") return 10 - depth;
  if (winner === "X") return depth - 10;
  if (board.every(Boolean)) return 0;

  let best = turn === "O" ? -Infinity : Infinity;
  for (let i = 0; i < board.length; i++) {
    if (board[i]) continue;
    board[i] = turn;
    const score = minimax(board, turn === "O" ? "X" : "O", depth + 1);
    board[i] = null;
    best = turn === "O" ? Math.max(best, score) : Math.min(best, score);
  }
  return best;
}

export function getBestTicTacToeMove(board: TicCell[]): number {
  const trial = [...board];
  let bestScore = -Infinity;
  let move = -1;
  for (let i = 0; i < trial.length; i++) {
    if (trial[i]) continue;
    trial[i] = "O";
    const score = minimax(trial, "X", 0);
    trial[i] = null;
    if (score > bestScore) {
      bestScore = score;
      move = i;
    }
  }
  return move;
}
