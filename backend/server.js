const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require('dotenv').config();

const app = express();
app.use(cors())
app.use(express.json())

require("./models/db.js");

const Todo = require("./routes/Todo.js")
app.use("/todo",Todo);


app.listen(process.env.PORT, () => {
      console.log(`Server running on port ${process.env.PORT}`);
    })