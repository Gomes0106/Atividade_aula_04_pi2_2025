const Game = require('../models/gameModel');
const mongoose = require('mongoose');

const createGame = async (req, res, next) => {
  try {
    const newGame = new Game(req.body);
    await newGame.save();
    res.status(201).json(newGame);
  } catch (error) {
    next(error); 
  }
};

const getAllGames = async (req, res, next) => {
  try {
    const games = await Game.find();
    res.status(200).json(games);
  } catch (error) {
    next(error);
  }
};

const getGameById = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: 'ID inválido.' });
    }

    const game = await Game.findById(id);
    if (!game) {
      return res.status(404).json({ message: 'Game não encontrado.' });
    }
    res.status(200).json(game);
  } catch (error) {
    next(error);
  }
};

const updateGame = async (req, res, next) => {
  try {
    const { id } = req.params;
     if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: 'ID inválido.' });
    }

    const updatedGame = await Game.findByIdAndUpdate(id, req.body, { new: true, runValidators: true });
    if (!updatedGame) {
      return res.status(404).json({ message: 'Game não encontrado.' });
    }
    res.status(200).json(updatedGame);
  } catch (error) {
    next(error);
  }
};

// Deletar um game (Delete)
const deleteGame = async (req, res, next) => {
  try {
    const { id } = req.params;
     if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: 'ID inválido.' });
    }

    const deletedGame = await Game.findByIdAndDelete(id);
    if (!deletedGame) {
      return res.status(404).json({ message: 'Game não encontrado.' });
    }
    res.status(200).json({ message: 'Game deletado com sucesso.' });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createGame,
  getAllGames,
  getGameById,
  updateGame,
  deleteGame,
};