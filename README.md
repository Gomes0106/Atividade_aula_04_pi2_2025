 Como Rodar o Projeto
1️ Pré-requisitos

Node.js v18+

Conta no MongoDB Atlas

2️ Instalar dependências
npm install

3️ Configurar variáveis de ambiente

Crie um arquivo .env baseado no .env.example:

cp .env.example .env


Edite o arquivo .env e adicione sua URI do MongoDB Atlas:

MONGODB_URI=mongodb+srv://usuario:senha@cluster.mongodb.net/gamesdb
PORT=3000

4️ Rodar o servidor

Modo desenvolvimento (com live reload):

npm run dev


Modo produção:

npm start


A API estará disponível em:

http://localhost:3000

 Exemplo de Requisição (POST /games)
{
  "titulo": "The Last of Us",
  "genero": "Ação/Aventura",
  "plataforma": "PlayStation",
  "lancamento": 2013
}

 Estrutura de Pastas
 api-games-express-mongo
├── src/
│   ├── server.js
│   ├── routes/
│   ├── controllers/
│   ├── models/
│   └── middlewares/
│       └── logger.js
├── .env.example
├── package.json
├── .gitignore
└── README.md
