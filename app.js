const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());
app.use(express.static('images'));

const characters = require('./charactes.json'); 

app.get('/api/characters', (req, res) => {
  const { house, search } = req.query;

  let filteredCharacters = characters;

  if (house) {
    filteredCharacters = filteredCharacters.filter(char =>
      char.house.toLowerCase().includes(house.toLowerCase())
    );
  }

  if (search && search.trim() !== '') {
    const searchTerm = search.toLowerCase().trim();

    filteredCharacters = filteredCharacters.filter(char =>
      Object.values(char)
        .filter(value => typeof value === 'string') 
        .some(value => value.toLowerCase().includes(searchTerm))
    );
  }

  res.json(filteredCharacters);
});

app.listen(PORT, () => {
  console.log(`Сервер запущен на http://localhost:${PORT}`);
});