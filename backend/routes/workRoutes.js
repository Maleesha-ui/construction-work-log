const express = require('express');
const router = express.Router();
const {
  getWorkEntries,
  createWorkEntry,
  updateWorkEntry,
  deleteWorkEntry,
} = require('../controllers/workController');

// Define routes for work entries
router.get('/', getWorkEntries);
router.post('/', createWorkEntry);
router.put('/:id', updateWorkEntry);
router.delete('/:id', deleteWorkEntry);

module.exports = router;
