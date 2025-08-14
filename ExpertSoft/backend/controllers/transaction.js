const db = require('../config/db');


async function getAllTransactions(req, res) {
  console.log('getAllTransactions started');
  try {
    const transactions = await db.query(`
      SELECT 
        t.trans_id, t.trans_date, t.amount, t.state, t.trans_type, t.id_plat,
        c.client_id, c.client_name,
        p.id_plat, p.platform_name
      FROM transactions t
      JOIN clients c ON t.client_id = c.client_id
      JOIN platform p ON t.trans_id = p.id_plat
      ORDER BY t.trans_date
    `);
    console.log('Data obtained:', transactions.length);
    res.json(transactions);
  } catch (error) {
    console.error('Error fetching transactions:', error);
    res.status(500).json({ message: 'Database error' });
  }
}


async function getTransaction(req, res) {
  const { id } = req.params;
  console.log('getTransaction started for ID:', id);
  try {
    const transactions = await db.query(`
     SELECT 
        t.trans_id, t.trans_date, t.amount, t.state, t.trans_type, t.id_plat,
        c.client_id, c.client_name,
        p.id_plat, p.platform_name
      FROM transactions t
      JOIN clients c ON t.client_id = c.client_id
      JOIN platform p ON t.trans_id = p.id_plat
      WHERE  t.trans_id = ?
    `, [id]);

    if (transactions.length === 0) {
      console.log('Transaction with ID not found:', id);
      return res.status(404).json({ message: 'Transaction not found' });
    }
    console.log('transaction found:', transactions[0]);
    res.json(transactions);
  } catch (error) {
    console.error('Error fetching transaction:', error);
    res.status(500).json({ message: 'Database error' });
  }
}


async function createTransaction(req, res) {
  console.log('createTransaction started with data:', req.body);

  try {
    const {
      trans_id,
      client_id,
      trans_date,
      amount,
      state,
      trans_type,
      id_plat
    } = req.body;


    const requiredFields = [
      'trans_id',
      'client_id',
      'trans_date',
      'amount',
      'state',
      'trans_type',
      'id_plat'
    ];

    for (const field of requiredFields) {
      if (!req.body[field]) {
        console.log(`Required field missing: ${field}`);
        return res.status(400).json({ message: `Missing required field: ${field}` });
      }
    }

    const result = await db.query(
      `INSERT INTO transaction
       (trans_id, client_id, trans_date, amount, state, trans_type, id_plat)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [
        trans_id,
        client_id,
        trans_date,
        amount,
        state,
        trans_type,
        id_plat,
      ]
    );

    console.log('Transaction created with ID:', result.insertId);
    res.status(201).json({ message: 'Transaction created', trans_id: result.insertId });

  } catch (error) {
    console.error('Error creating transaction:', error);
    res.status(500).json({ message: 'Database error', details: error.message });
  }
}


async function updateTransaction(req, res) {
  const { id } = req.params;
  console.log('updateTransaction started for ID:', id, 'with data:', req.body);
  try {
    const { trans_id, client_id, trans_date, amount, state, trans_type, id_plat } = req.body;

    if (!trans_id && !client_id && !trans_date && !amount && !state && !trans_type && !id_plat) {
      console.log('There are no fields to update');
      return res.status(400).json({ message: 'At least one field must be provided to update' });
    }

    let query = 'UPDATE transactions SET ';
    const params = [];
    if (trans_id) { query += 'trans_id = ?, '; params.push(trans_id); }
    if (client_id) { query += 'client_id = ?, '; params.push(client_id); }
    if (trans_date) { query += 'trans_date = ?, '; params.push(trans_date); }
    if (amount) { query += 'amount = ?, '; params.push(amount); }
    if (state) { query += 'state = ?, '; params.push(state); }
    if (trans_type) { query += 'trans_type = ?, '; params.push(trans_type); }
    if (id_plat) { query += 'id_plat = ?, '; params.push(id_plat); }

    query = query.slice(0, -2); 
    query += ' WHERE trans_id = ?';
    params.push(id);

    const result = await db.query(query, params);

    if (result.affectedRows === 0) {
      console.log('The transaction to update with ID was not found:', id);
      return res.status(404).json({ message: 'Transaction not found' });
    }

    console.log('Updated quote:', id);
    res.json({ message: 'Transaction updated' });
  } catch (error) {
    console.error('Error updating transaction:', error);
    res.status(500).json({ message: 'Database error', details: error.message });
  }
}


async function deleteTransaction(req, res) {
  const { id } = req.params;
  console.log('deleteTransaction started for ID:', id);
  try {
    const result = await db.query('DELETE FROM transactions WHERE trans_id = ?', [id]);

    if (result.affectedRows === 0) {
      console.log('The transaction to delete with ID was not found:', id);
      return res.status(404).json({ message: 'Transaction not found' });
    }

    console.log('transaction deleted:', id);
    res.json({ message: 'transaction deleted' });
  } catch (error) {
    console.error('Error deleting transaction:', error);
    res.status(500).json({ message: 'Database error', details: error.message });
  }
}

module.exports = {
  getAllTransactions,
  getTransaction,
  createTransaction,
  updateTransaction,
  deleteTransaction,
};
