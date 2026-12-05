const express = require("express");
const app = express();
const port = process.env.PORT || 3000;
console.log("I am on server");
console.log("I am on earth");

app.listen(port,function (){

console.log("server is running on port : http://localhost"+port)

})