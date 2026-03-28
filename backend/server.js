import bodyParser from "body-parser"; 
import express from "express";
import cors from "cors";
import taskrouter from "./taskroute/taskroute.js"
const app=express();

app.use(cors());
app.use(bodyParser.json());
app.use("/task",taskrouter);
try{

app.get("/",(req,res)=>{
  res.send("server is sending");
});


}

catch(  err){
  console.log(err);
}

const port=3000;
app.listen(port,()=>{
console.log(`server is running on port http://localhost:${port}`);
});