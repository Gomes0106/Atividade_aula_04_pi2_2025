require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectToDb = require('./db/connection');
const gameRoutes = require('./routes/gameRoutes');
const errorHandler = require('./middlewares/errorHandler');
const logger = require('./middlewares/logger'); 

const app = express();
const PORT = process.env.PORT || 3000;


app.use(cors()); 
app.use(express.json()); 
app.use(logger); 

connectToDb();

app.use('/api', gameRoutes); 

app.get('/', (req, res) => {
  res.send('API de Games está funcionando!');
});

app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});