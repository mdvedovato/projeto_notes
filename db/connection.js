const { MongoClient } = require('mongodb');

const uri = "mongodb+srv://admin:123456Aa!@cluster0.8pyvoyw.mongodb.net/?retryWrites=true&w=majority";

let database;

const connectToDb = async () => {
  const client = await MongoClient.connect(uri);
  database = client.db('notesDb');
  console.log('Conectado ao MongoDB Atlas 🚀');
};

const getDb = () => {
  if (!database) throw new Error('DB não inicializado');
  return database;
};

module.exports = {
  connectToDb,
  getDb
};