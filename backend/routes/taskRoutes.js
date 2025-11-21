const express = require('express');
const router = express.Router();
const {
    createTask,
    getAllTasks,
    getTaskById,
    updateTask,
    deleteTask
} = require('../controllers/taskController');
const {
    validateCreateTask,
    validateUpdateTask
} = require('../middleware/validation');

// Routes
router.route('/')
    .get(getAllTasks)
    .post(validateCreateTask, createTask);

router.route('/:id')
    .get(getTaskById)
    .put(validateUpdateTask, updateTask)
    .delete(deleteTask);

module.exports = router;
