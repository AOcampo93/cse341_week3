// controllers/contacts.js
const mongodb = require('../db/connect');
const { ObjectId } = require('mongodb');

const getAll = async (req, res, next) => {
  try {
    const db = mongodb.getDb();
    const docs = await db.collection('contacts').find({}).toArray();
    res.status(200).json(docs);
  } catch (err) {
    next(err);
  }
};

const getSingle = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!ObjectId.isValid(id)) {
      return res.status(400).json({ error: 'Invalid contact id' });
    }
    const db = mongodb.getDb();
    const doc = await db.collection('contacts').findOne({ _id: new ObjectId(id) });
    if (!doc) {
      return res.status(404).json({ error: 'Contact not found' });
    }
    res.status(200).json(doc);
  } catch (err) {
    next(err);
  }
};

const createContact = async (req, res, next) => {
  try {
    const contact = {
      firstName: req.body.firstName,
      lastName: req.body.lastName,
      email: req.body.email,
      favoriteColor: req.body.favoriteColor,
      birthday: req.body.birthday
    };

    const db = mongodb.getDb();
    const result = await db.collection('contacts').insertOne(contact);

    // acknowledged + insertedId garantizan que se creó
    res.status(201).json({ insertedId: result.insertedId });
  } catch (err) {
    next(err);
  }
};

const updateContact = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!ObjectId.isValid(id)) {
      return res.status(400).json({ error: 'Invalid contact id' });
    }

    // Si quieres reemplazar todo el documento, usa replaceOne.
    // Aquí usamos updateOne + $set para actualizar solo los campos enviados.
    const update = {
      firstName: req.body.firstName,
      lastName: req.body.lastName,
      email: req.body.email,
      favoriteColor: req.body.favoriteColor,
      birthday: req.body.birthday
    };

    const db = mongodb.getDb();
    const result = await db
      .collection('contacts')
      .updateOne({ _id: new ObjectId(id) }, { $set: update });

    if (result.matchedCount === 0) {
      return res.status(404).json({ error: 'Contact not found' });
    }

    // 204 = sin contenido cuando se actualiza correctamente
    return res.status(204).send();
  } catch (err) {
    next(err);
  }
};

const deleteContact = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!ObjectId.isValid(id)) {
      return res.status(400).json({ error: 'Invalid contact id' });
    }

    const db = mongodb.getDb();
    const result = await db.collection('contacts').deleteOne({ _id: new ObjectId(id) });

    if (result.deletedCount === 0) {
      return res.status(404).json({ error: 'Contact not found' });
    }

    return res.status(204).send();
  } catch (err) {
    next(err);
  }
};

module.exports = {
  getAll,
  getSingle,
  createContact,
  updateContact,
  deleteContact
};
