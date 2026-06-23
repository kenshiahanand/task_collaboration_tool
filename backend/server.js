const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect(
"mongodb://kenshiahanand_db_user:oWhy8bsQWdJ46qF3@ac-jmahovz-shard-00-00.aqtueaa.mongodb.net:27017,ac-jmahovz-shard-00-01.aqtueaa.mongodb.net:27017,ac-jmahovz-shard-00-02.aqtueaa.mongodb.net:27017/?ssl=true&replicaSet=atlas-14nzv3-shard-0&authSource=admin&appName=Cluster0"
)
.then(() => {
console.log("✅ MongoDB Connected");
})
.catch((err) => {
console.log("❌ MongoDB Error");
console.log(err);
});

const taskSchema = new mongoose.Schema({
title: String,
description: String,
priority: String,
dueDate: String,
status: {
type: String,
default: "Pending"
},
createdAt: {
type: Date,
default: Date.now
}
});

const Task = mongoose.model(
"Task",
taskSchema
);

app.get("/", (req,res)=>{
res.send("Task Collaboration Backend Working");
});

// CREATE TASK
app.post("/task", async(req,res)=>{
try{

const task = new Task({
title:req.body.title,
description:req.body.description,
priority:req.body.priority,
dueDate:req.body.dueDate
});

await task.save();

res.json({
message:"Task Added"
});

}
catch(error){
res.status(500).json({
message:"Error Adding Task"
});
}
});

// GET TASKS
app.get("/task", async(req,res)=>{
try{

const tasks = await Task.find().sort({
createdAt:-1
});

res.json(tasks);

}
catch(error){
res.status(500).json({
message:"Error Fetching Tasks"
});
}
});

// DELETE
app.delete("/task/:id", async(req,res)=>{
try{

await Task.findByIdAndDelete(
req.params.id
);

res.json({
message:"Task Deleted"
});

}
catch(error){
res.status(500).json({
message:"Delete Failed"
});
}
});

// UPDATE
app.put("/task/:id", async(req,res)=>{
try{

await Task.findByIdAndUpdate(
req.params.id,
{
title:req.body.title,
description:req.body.description,
priority:req.body.priority,
dueDate:req.body.dueDate,
status:req.body.status
}
);

res.json({
message:"Task Updated"
});

}
catch(error){
res.status(500).json({
message:"Update Failed"
});
}
});

app.listen(5000,()=>{
console.log(
"Server running on port 5000"
);
});