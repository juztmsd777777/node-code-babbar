const express = require("express");
const fs = require("fs");
const app= express();

app.get("/", (req,res) =>{
    const data= fs.readFileSync("index.html");
    res.send(data.toString());
})


app.get("/about" , (req,res) =>{
    res.send("This is about page");
})
app.listen(3000, () =>{
    console.log("server is runnign on port 3000");
} )