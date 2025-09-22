const errorHandler = (err, req, res, next) => {
  console.error(err.stack);

  if (err.name === 'ValidationError') {
    const messages = Object.values(err.errors).map(val => val.message);
    return res.status(400).json({
      message: 'Erro de validação.',
      errors: messages
    });
  }

  if (err.name === 'CastError' && err.kind === 'ObjectId') {
    return res.status(400).json({ message: 'ID fornecido é inválido.' });
  }

  res.status(500).json({ message: 'Ocorreu um erro interno no servidor.' });
};

module.exports = errorHandler;