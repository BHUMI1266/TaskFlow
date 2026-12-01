const mongoose = require('mongoose');

const taskSchema = new mongoose.Schema(
    {
        title:{
            type:String,
            required:true
        },

        description:{
            type:String,
            required:true
        },
        
        status: {
            type: String,
            enum: ["Pending", "In Progress", "Completed"],
            default: "Pending"
        },

        priority: {
            type: String,
            enum: ["Low", "Medium", "High"],
            default: "Medium"
    },

        dueDate: {
            type: Date,
            default: null
        }
    },
    {
        timestamps:true
    }

);
const Task = mongoose.model("Task", taskSchema);

module.exports = Task;