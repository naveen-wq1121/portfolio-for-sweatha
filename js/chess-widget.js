/* ==========================================================================
   INTERACTIVE CHESS ARENA ENGINE
   Highlighting Sweatha's 1st Prize Town Chess Championship Achievement
   ========================================================================== */

(function () {
  'use strict';

  const boardEl = document.getElementById('chess-board');
  const statusEl = document.getElementById('chess-status');
  const resetBtn = document.getElementById('chess-reset-btn');
  const puzzleBtn = document.getElementById('chess-puzzle-btn');

  if (!boardEl) return;

  // Initial Chess Board Setup (8x8 matrix)
  const initialBoard = [
    ['r', 'n', 'b', 'q', 'k', 'b', 'n', 'r'],
    ['p', 'p', 'p', 'p', 'p', 'p', 'p', 'p'],
    ['', '', '', '', '', '', '', ''],
    ['', '', '', '', '', '', '', ''],
    ['', '', '', '', '', '', '', ''],
    ['', '', '', '', '', '', '', ''],
    ['P', 'P', 'P', 'P', 'P', 'P', 'P', 'P'],
    ['R', 'N', 'B', 'Q', 'K', 'B', 'N', 'R']
  ];

  const pieceSymbols = {
    'K': '♔', 'Q': '♕', 'R': '♖', 'B': '♗', 'N': '♘', 'P': '♙',
    'k': '♚', 'q': '♛', 'r': '♜', 'b': '♝', 'n': '➞', 'p': '♟'
  };

  let boardState = JSON.parse(JSON.stringify(initialBoard));
  let selectedSquare = null;
  let turn = 'white'; // white = player, black = Sweatha AI
  let moveHistory = [];

  function renderBoard() {
    boardEl.innerHTML = '';
    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 8; c++) {
        const sq = document.createElement('div');
        const isDark = (r + c) % 2 === 1;
        sq.className = `chess-square ${isDark ? 'dark' : 'light'}`;
        sq.dataset.row = r;
        sq.dataset.col = c;

        const piece = boardState[r][c];
        if (piece) {
          sq.textContent = pieceSymbols[piece] || piece;
        }

        if (selectedSquare && selectedSquare.r === r && selectedSquare.c === c) {
          sq.classList.add('selected');
        }

        sq.addEventListener('click', () => handleSquareClick(r, c));
        boardEl.appendChild(sq);
      }
    }
  }

  function handleSquareClick(r, c) {
    const piece = boardState[r][c];

    // If selecting own piece
    if (selectedSquare) {
      if (selectedSquare.r === r && selectedSquare.c === c) {
        // Deselect
        selectedSquare = null;
        renderBoard();
        return;
      }

      // Try move
      const fromR = selectedSquare.r;
      const fromC = selectedSquare.c;
      const movingPiece = boardState[fromR][fromC];

      // Execute move
      boardState[r][c] = movingPiece;
      boardState[fromR][fromC] = '';
      selectedSquare = null;
      renderBoard();

      // Check for pawn promotion simple
      if (movingPiece === 'P' && r === 0) boardState[r][c] = 'Q';

      statusEl.textContent = "Great Move! Sweatha AI is thinking...";
      turn = 'black';

      // Sweatha AI Response after delay
      setTimeout(makeAIMove, 600);
    } else {
      // Select piece if it belongs to white (uppercase)
      if (piece && piece === piece.toUpperCase()) {
        selectedSquare = { r, c };
        renderBoard();
      }
    }
  }

  function makeAIMove() {
    // Find all black pieces (lowercase)
    const blackPieces = [];
    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 8; c++) {
        const piece = boardState[r][c];
        if (piece && piece === piece.toLowerCase()) {
          blackPieces.push({ r, c, piece });
        }
      }
    }

    if (blackPieces.length === 0) return;

    // Pick a random piece and simple empty/capture target
    let moved = false;
    for (let attempts = 0; attempts < 30; attempts++) {
      const randomPiece = blackPieces[Math.floor(Math.random() * blackPieces.length)];
      const dr = Math.floor(Math.random() * 3) - 1; // -1, 0, 1
      const dc = Math.floor(Math.random() * 3) - 1;
      const targetR = randomPiece.r + 1; // move down generally
      const targetC = Math.max(0, Math.min(7, randomPiece.c + dc));

      if (targetR < 8 && (!boardState[targetR][targetC] || boardState[targetR][targetC] === boardState[targetR][targetC].toUpperCase())) {
        boardState[targetR][targetC] = randomPiece.piece;
        boardState[randomPiece.r][randomPiece.c] = '';
        moved = true;
        break;
      }
    }

    turn = 'white';
    renderBoard();
    statusEl.textContent = "Your turn! Make your strategic move.";
  }

  // Tactical Puzzle Challenge
  if (puzzleBtn) {
    puzzleBtn.addEventListener('click', () => {
      // Mate in 1 puzzle setup
      boardState = [
        ['r', '', 'b', 'q', 'k', 'b', 'n', 'r'],
        ['p', 'p', 'p', 'p', '', 'p', 'p', 'p'],
        ['', '', 'n', '', '', '', '', ''],
        ['', '', '', '', 'p', '', '', ''],
        ['', '', 'B', '', 'P', '', '', ''],
        ['', '', '', '', '', 'Q', '', ''],
        ['P', 'P', 'P', 'P', '', 'P', 'P', 'P'],
        ['R', 'N', 'B', '', 'K', '', 'N', 'R']
      ];
      selectedSquare = null;
      renderBoard();
      statusEl.textContent = "🏆 Tactical Puzzle: Scholar's Mate opportunity! Can you find checkmate?";
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      boardState = JSON.parse(JSON.stringify(initialBoard));
      selectedSquare = null;
      turn = 'white';
      renderBoard();
      statusEl.textContent = "Board Reset! You are White. Your move!";
    });
  }

  renderBoard();
})();
