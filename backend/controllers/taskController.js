const Task = require("../models/Task");

const createTask=async(req,res)=>{
    try{
        const task=await Task.create(req.body);

        res.status(201).json({
            success:true,
            message:"Task Created Successfully",
            task
        });
    }
    catch(error){
        res.status(500).json({
            success:false,
            message:error.message
        });
    }
};

//create all tasks
const getAllTasks=async(req,res)=>{
    try{
        const tasks=await Task.find();
        res.status(200).json({
            success:true,
            message:"Tasks Retrieved Successfully",
            tasks
        });
    }
    catch(error){
        res.status(500).json({
            success:false,
            message:error.message
        });
    }
};
// GET SINGLE TASK
const getTaskById = async (req, res) => {
    try {
        const task = await Task.findById(req.params.id);

        if (!task) {
            return res.status(404).json({
                success: false,
                message: "Task Not Found"
            });
        }

        res.status(200).json({
            success: true,
            task
        });
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};
// UPDATE TASK
const updateTask = async (req, res) => {
    try {
        const task = await Task.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!task) {
            return res.status(404).json({
                success: false,
                message: "Task Not Found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Task Updated Successfully",
            task
        });
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// DELETE TASK
const deleteTask = async (req, res) => {
    try {
        const task = await Task.findByIdAndDelete(req.params.id);

        if (!task) {
            return res.status(404).json({
                success: false,
                message: "Task Not Found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Task Deleted Successfully"
        });
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

module.exports={createTask, getAllTasks, getTaskById, updateTask, deleteTask};