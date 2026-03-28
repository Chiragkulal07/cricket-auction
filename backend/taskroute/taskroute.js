import express from "express";
import taskservice from "../services/taskservices.js"
const router=express.Router();


router.get("/",(req,res)=>{
    const alltasks=taskservice.gettask();
    res.send(alltasks);
});

router.post("/addtask",(req,res)=>{
     const title=req.body.title;
     if (!title) return res.status(400).send("Title is required");
     const addedTask=taskservice.addtask(title);
     res.send(addedTask);
});

router.get("/gettask",(req,res)=>{
    const alltasks=taskservice.gettask();
    res.send(alltasks);
});

router.delete("/deletetask/:id",(req,res)=>{
    const id=req.params.id;
    const success=taskservice.deletetask(id);
    if (success) {
        res.send("Task deleted successfully");
    } else {
        res.status(404).send("Task not found");
    }
});

router.put("/updatetask/:id",(req,res)=>{
    const id=req.params.id;
    const updates=req.body; // Expect { completed: bool } or { title: string }
    const updatedTask=taskservice.upadatetask(id, updates);
    if (updatedTask) {
        res.send(updatedTask);
    } else {
        res.status(404).send("Task not found");
    }
})  ;

export default router; 