const express = require("express");
const router = express.Router();
const taskController = require('../controllers/taskController')

// add task
router.post('/tasks/add', taskController.addTaskController)

//get all tasks
router.get('/tasks', taskController.getAllTaskController)

//update task
router.put('/tasks/:id/update', taskController.updateTaskController)

//delete task
router.delete('/tasks/:id/delete', taskController.deleteTaskController)

module.exports = router;