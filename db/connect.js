// db/connect.js
// Módulo para manejar la conexión a la base de datos MongoDB
const dotenv = require('dotenv');
dotenv.config();
// Importa el cliente de MongoDB
const { MongoClient } = require('mongodb');

let _client = null;
let _db = null;

// Función para validar que la URI de MongoDB tenga un esquema correcto
function hasValidScheme(uri) {
  return typeof uri === 'string' && /^mongodb(\+srv)?:\/\//.test(uri);
}
// Inicializa la conexión a la base de datos
const initDb = (callback) => {
  if (_db) {
    return callback(null, _db);
  }
  // Obtiene la URI de MongoDB desde las variables de entorno
  const uri = process.env.MONGODB_URI;
  // Valida la URI
  if (!hasValidScheme(uri)) {
    return callback(
      new Error(
        `Invalid or missing MONGODB_URI. Got: ${
          uri === undefined ? 'undefined' : JSON.stringify(uri)
        }\n` +
          `Check your .env file in the project root. It should look like:\n` +
          `MONGODB_URI=mongodb+srv://user:password@host/dbname?retryWrites=true&w=majority\n` +
          `Or for local:\n` +
          `MONGODB_URI=mongodb://127.0.0.1:27017/dbname`
      )
    );
  }

  const client = new MongoClient(uri);
  client
    .connect()
    .then((connected) => {
      _client = connected;

      // Selección del nombre de BD
      let dbName = process.env.MONGODB_DB;
      if (!dbName) {
        try {
          const pathname = new URL(uri).pathname; // por ej. "/cse341"
          if (pathname && pathname !== '/') {
            dbName = pathname.slice(1);
          }
        } catch {
          // Si URL falla (uri sin /db), ignoramos
        }
      }

      _db = dbName ? _client.db(dbName) : _client.db(); // si no hay nombre, usa default
      return callback(null, _db);
    })
    .catch((err) => {
      return callback(err);
    });
};

const getDb = () => {
  if (!_db) {
    throw new Error('Database not initialized. Call initDb(callback) before using getDb().');
  }
  return _db;
};

const getClient = () => {
  if (!_client) {
    throw new Error('Client not initialized. Call initDb(callback) first.');
  }
  return _client;
};

const closeDb = async () => {
  if (_client) {
    await _client.close();
    _client = null;
    _db = null;
  }
};

module.exports = {
  initDb,
  getDb,
  getClient,
  closeDb
};
