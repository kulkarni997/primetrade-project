const express = require('express');
const router = express.Router();
const { createTask, getTasks, deleteTask } = require('../controllers/taskController');
const { protect } = require('../middleware/auth'); // Gatekeeper middleware

// Use 'protect' on all these routes to ensure the user is logged in
router.route('/')
  .get(protect, getTasks)
  .post(protect, createTask);

router.route('/:id')
  .delete(protect, deleteTask);

module.exports = router;