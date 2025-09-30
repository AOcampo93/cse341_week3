// app.js
// Crear y configurar el servidor Express
const express = require('express');
// Analizar el cuerpo de las solicitudes entrantes en formato JSON
const bodyParser = require('body-parser');
// Módulo personalizado para la conexión a la base de datos MongoDB
const mongodb = require('./db/connect');
// Puerto en el que el servidor escuchará las solicitudes
const port = process.env.PORT || 8080;
// Crear una instancia de la aplicación Express
const app = express();
// Configurar middleware para analizar JSON y manejar CORS
app
  // Parsear el cuerpo de las solicitudes entrantes como JSON
  .use(bodyParser.json())
  .use((req, res, next) => {
    // Configurar encabezados CORS para permitir solicitudes desde cualquier origen
    res.setHeader('Access-Control-Allow-Origin', '*');
    next();
  })
  // Usar las rutas definidas en el archivo routes.js para manejar las solicitudes
  .use('/', require('./routes'));

// Iniciar la conexión a la base de datos y luego iniciar el servidor
mongodb.initDb((err, mongodb) => {
  if (err) {
    console.log(err);
  } else {
    app.listen(port);
    console.log(`Connected to DB and listening on ${port}`);
  }
});
