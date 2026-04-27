const Router = require('express').Router;
const db = require("../db/connection");
const {ObjectId} = require('mongodb');

const router = Router();

// Receber todas as notas
// Receber todas as notas (lista - home)
router.get('/', async function(req, res) {
  try {
    const notes = await db.getDb().collection('notes').find().toArray();
    return res.render('home', { notes });
  } catch (err) {
    console.error('Erro ao carregar notas:', err);
    return res.status(500).render('home', { notes: [] });
  }

})

// View de edição
router.get('/edit/:id', function(req, res) {

  (async() => {

    const id = new ObjectId(req.params.id);

    const note = (await db.getDb().collection('notes').find({ _id: id}).toArray())[0]

    // console.log(note)

    res.render('notes/edit', {note});

  })()
    .catch(err => console.log(err))

});

// View para criar nova nota
router.get('/create', function(req, res) {
  try {
    return res.render('notes/create');
  } catch (err) {
    console.error('Erro ao abrir view de criação:', err);
    return res.status(500).redirect('/notes');
  }

});

// View individual de detalhes da nota
router.get('/:id', function(req, res) {

  (async() => {

    const id = new ObjectId(req.params.id);

    const note = (await db.getDb().collection('notes').find({ _id: id}).toArray())[0]

    // console.log(note)

    res.render('notes/detail', {note});

  })()
    .catch(err => console.log(err))

});

// Post de atualização de Nota
router.post('/update', function(req, res) {

  const data = req.body;
  const id = new ObjectId(data.id);
  const title = data.title;
  const desc = data.description;

  db.getDb()
    .collection('notes')
    .updateOne({_id: id}, { $set: { title: title, desc: desc } })

  return res.redirect('/notes');

});

// Post de criação de Nota
router.post('', function(req, res) {

  const data = req.body;
  const title = data.title;
  const desc = data.description;

  db.getDb()
    .collection('notes')
    .insertOne({title: title, desc: desc})

  return res.redirect('/notes');

});

// Post de remoção de Nota
router.post('/delete', function(req, res) {

  const data = req.body;
  const id = new ObjectId(data.id);

  db.getDb()
    .collection('notes')
    .deleteOne({_id: id})

  return res.redirect('/notes');

});

module.exports = router;
