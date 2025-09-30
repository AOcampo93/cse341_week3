// routes/contacts.js
// Crea el enrutador para las rutas de contactos
const express = require('express');
const router = express.Router();
// Importa el controlador de contactos
const contactsController = require('../controllers/contacts');

// Define las rutas y asigna los métodos del controlador correspondientes
router.get('/', contactsController.getAll);
// Ruta para obtener un contacto por ID 
router.get('/:id', contactsController.getSingle);
// Ruta para crear un nuevo contacto
router.post('/', contactsController.createContact);
// Ruta para actualizar un contacto existente por ID
router.put('/:id', contactsController.updateContact);
// Ruta para eliminar un contacto por ID
router.delete('/:id', contactsController.deleteContact);
// Exporta el enrutador
module.exports = router;
