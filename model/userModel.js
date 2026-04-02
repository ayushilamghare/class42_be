const mongoose = require("mongoose")

const userSchema = new mongoose.Schema({
    name:{
        type: String,
        required: true
    },
     name:{
        type: String,
        required: true,
        unique: true
    },
    age:{
        type: Number
    }
},{
    timestamps: true // generate the createdAt and updatedAt
})

//create model i.e collection

const User = mongoose.model("users", userSchema)

module.exports = User