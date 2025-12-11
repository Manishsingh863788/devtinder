const express = require('express');
const app =express();
app.use((req,res)=>{
    res.send("Hello from the server!");
});
app.use("/test",(req,res)=>{
    res.send("hello hello hello!");
})

app.listen(5000, ()=>{
    console.log("Manya surme aa re la ye");
});