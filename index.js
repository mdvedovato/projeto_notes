const express = require('express');
const { engine } = require('express-handlebars');

const notesRoutes = require('./routes/notes');
const { connectToDb } = require('./db/connection');

const app = express();
const port = 8000;

app.engine('handlebars', engine());
app.set('view engine', 'handlebars');

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static('public'));

app.use('/notes', notesRoutes);

app.get('/', async (req, res) => {
  res.redirect('/notes');
});

connectToDb()
  .then(() => {
    app.listen(port, () => {
      console.log(`Projeto rodando na porta ${port}`);
    });
  })
  .catch(err => console.error(err));