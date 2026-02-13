const tasks = require('../models/tasksModel');


// Add new task
exports.addTaskController = async (req, res)=>{
    console.log("Inside addTaskController");
    
    const {title, description} = req.body;

    try{
        const existingTask = await tasks.findOne({title})
        if(existingTask){
            res.status(409).json("Taks already added")
        }
        else{
            const newTask = await tasks.create(
                {title, description}
            )
            res.status(200).json(newTask)
        }
    }catch(err){
        console.log(err);
        res.status(500).json(err)
    }
}

//Get all tasks
exports.getAllTaskController = async (req, res)=>{
    console.log("Inside getAllTaskController");

    try{
        const allTask = await tasks.find();
            res.status(200).json(allTask)
    }catch(err){
        console.log(err);
        res.status(500).json(err)
    }
}

//Update a task

exports.updateTaskController = async (req, res)=>{
    console.log("Inside updateTaskController");
    
    const {title, description, status} = req.body;
    const { id } = req.params;

    try{
        const updateTask = await tasks.findByIdAndUpdate({_id : id},
            {title, description, status},
            {new : true}
        )
        res.status(200).json(updateTask)
        
    }catch(err){
        console.log(err);
        res.status(500).json(err)
    }
}

// Delete a task
exports.deleteTaskController = async (req, res)=>{
    console.log("Inside deleteTaskController");
    
    const { id } = req.params;

    try{
        const deletedTask = await tasks.findByIdAndDelete({_id : id})
        res.status(200).json(deletedTask)
        
    }catch(err){
        console.log(err);
        res.status(500).json(err)
    }
}