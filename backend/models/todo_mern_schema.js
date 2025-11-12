const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const todo_mern_schema = new Schema({
    title:{
        type:String,
        required:true,
        unique: true
    },
    status: {
        type:String,
        required:true,
    },
    createdOn:{
        type:String,
        required:true,
    },
    submittedAt: {
    type: Date,
    default: Date.now,
  }
})

const todo_mern_model = mongoose.model("todo_data",todo_mern_schema);

module.exports = todo_mern_model;