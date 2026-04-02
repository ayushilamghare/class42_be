const mongoose = require('mongoose')

//create a connection

const connectDB = async()=>{
    try {
        const conn = await mongoose.connect(process.env.MONGO_URL)
        console.log("Connection with MongoDB succesfull")
    } catch (error) {
        console.log(error)
    }
}

module.exports = connectDB