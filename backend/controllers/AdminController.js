const todo_mern_model = require("../models/todo_mern_schema.js");

const get_all_todo = async (req,res)=>{
   try{
        const allTodo = await todo_mern_model.find().sort({submittedAt:-1});
        // console.log(allTodo)
        res.status(200).json(allTodo);

        }catch(error){
            res.status(500).json({message:error});
        }
}

const update_todo = async (req,res)=>{
   try {
    const { id } = req.params;
    const {title,status} = req.body;


    const updatedUser = await todo_mern_model.findByIdAndUpdate(id,{title,status},{new:true});


    if (!updatedUser) {
      return res.status(404).json({ message: "data not found" });
    }
    res.json({ message: "Data updateed successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

module.exports = {get_all_todo,update_todo};