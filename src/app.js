const express = require("express");
const app = express();
app.use("/test",function(req,res){
    res.send("Hello World");
});
app.use("/hello",(req,res)=>{
    res.send("Hello from /hello route");
});
app.listen(8888,() => {
    console.log("Server is running on port 8888");
});