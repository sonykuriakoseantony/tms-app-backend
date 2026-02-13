const mongoose = require("mongoose");

const taskSchema = new mongoose.Schema({
    title : {
        type : String,
        required : true
    },
    description : {
        type : String
    },
    status : {
        type : String,
        default : "pending"
    }
},
{
    timestamps : true
}
)

const tasks = mongoose.model("tasks", taskSchema);
module.exports = tasks;