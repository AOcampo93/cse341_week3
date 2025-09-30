// routes/index.js
// Configura el enrutador principal y monta las rutas de contactos
const express = require('express');
// Crea el enrutador principal
const router = express.Router();
// Monta las rutas de contactos en el enrutador principal
router.use('/contacts', require('./contacts'));
// Exporta el enrutador principal
module.exports = router;
