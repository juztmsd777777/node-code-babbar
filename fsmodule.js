const fs = require("fs");

const a = fs.readFileSync("demo.txt" , "utf8");
console.log(a.toString());




module.exports= fs;