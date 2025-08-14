const db = require('../config/db');

async function getAllClients(req, res) {
  try {
    const clients = await db.query('SELECT client_id, client_name, email, identification, address, phone FROM clients');
    res.json(clients);
  } catch (error) {
    console.error('Error getting clients:', error);
    res.status(500).json({ message: 'Database error' });
  }
}

async function createClient(req, res) {
  try {
    const { client_name, email, identification, address, phone} = req.body;

    if (!client_name || !email || !identification || !address || !phone) {
      return res.status(400).json({ message: 'Mandatory data is missing' });
    }

  
    const result = await db.query(
      'INSERT INTO clients (client_name, email, identification, address, phone) VALUES (?, ?, ?, ?, ?)',
      [client_name, email, identification, address, phone]
    );

    res.status(201).json({ message: 'client created', client_id: result.insertId });
  } catch (error) {
    console.error('Error creating client:', error);
    res.status(500).json({ message: 'Database error', details: error.message });
  }
}

module.exports = {
  getAllClients,
  createClient,
};
