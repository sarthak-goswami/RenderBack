const express = require("express");
const mongoose = require("mongoose");
const fs = require("fs");
const { type } = require("os");
const app = express();
const PORT = 8000;
const userRouter = require("./routes/user");
const {connectToMongoDB} = require('./connection');
const {logReqRes} = require('./Middlewares')

//connecting


connectToMongoDB("mongodb://127.0.0.1:27017/test-app1").then(()=>console.log("mongDB conneted")).catch((err)=>console.log("error while connecting mongoDB",err));

//Middleware
app.use(express.urlencoded({ extended: false }));
app.use(logReqRes("log.txt"));

app.use("/api/users",userRouter);

app.listen(PORT, console.log(`server started on port:${PORT}`));
