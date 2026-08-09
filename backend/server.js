const express = require("express");
const cors = require("cors");
const app = express();

require("dotenv").config();
const PORT = process.env.PORT || 5000;
require("./config/db");

const bookroutes = require("./routes/books");
const userroutes = require("./routes/users");

app.use(cors());
app.use(express.json());




app.get("/",(req,res)=>{
    res.send("WELCOME TO BACKEND❤️");
})

app.use("/books",bookroutes);
app.use("/users",userroutes);



app.listen(PORT,()=>{
    console.log("Listening to port 5000");
})