//import packages 
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");
const taskRoutes = require("./routes/taskRoutes");


//create express application
const app=express();

app.use(cors());
app.use(express.json());
connectDB();

//api route
app.use("/api/tasks",taskRoutes);

app.get("/",(req,res)=>{
    res.send("TestFlow API Is Running Successfully!");
});

const PORT=process.env.PORT || 5000;

app.listen(PORT,()=>{
        console.log(`Server Is Running On PORT ${PORT}`);
});