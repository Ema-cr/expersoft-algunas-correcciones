const express = require('express');
const router = express.Router();
const {
  getAllTransactions,
  getTransaction,
  createTransaction,
  updateTransaction,
  deleteTransaction
} = require('../controllers/transaction');


router.get('/', getAllTransactions);


router.get('/:id', getTransaction);


router.post('/', createTransaction);


router.put('/:id', updateTransaction);


router.delete('/:id', deleteTransaction);

module.exports = router;
