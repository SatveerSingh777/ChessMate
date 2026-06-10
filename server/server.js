const express = require('express');
const cors = require('cors');
const { Chess } = require('chess.js');

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

app.post('/validate-move', (req, res) => {
  try {
    const { fen, move } = req.body;  // fen = FEN string (board state), move = {from, to}
    const chess = new Chess(fen || 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1');  // Default starting position

    const validatedMove = chess.move(move);
    if (validatedMove) {
      res.json({ success: true, newFen: chess.fen(), turn: chess.turn() });
    } else {
      res.json({ success: false, error: 'Invalid move' });
    }
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});