const mongoose = require('mongoose');

const gameSchema = new mongoose.Schema({
  titulo: {
    type: String,
    required: [true, 'O campo título é obrigatório.']
  },
  genero: {
    type: String,
    required: [true, 'O campo gênero é obrigatório.']
  },
  plataforma: {
    type: String,
    required: [true, 'O campo plataforma é obrigatório.']
  },
  lancamento: {
    type: Number,
    required: [true, 'O campo ano de lançamento é obrigatório.']
  }
}, {
  timestamps: true 
});

const Game = mongoose.model('Game', gameSchema);

module.exports = Game;