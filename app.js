const express = require("express")
const dotenv = require("dotenv")

dotenv.config()

const app = express()

//connection with th db

const connectDB= require("./config/db");

connectDB();
//middleware to parse json for post/put
app.use(express.json())

//import userRouter
const userRouter = require("./routes/userRoute")

//localhost://5005/api/users => default
app.use("/api/users", userRouter)

const PORT = process.env.PORT;

app.listen(PORT, ()=>{
    console.log("server is runnig at 5004")
})