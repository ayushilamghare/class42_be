const User = require("../model/userModel")

//create user

exports.createUser = async (req, res) => {

    try {
        const { name, email, age } = req.body;

        const user = await User.create({
            name, email, age
        })

        res.status(200).json({
            success: true,
            data: user
        })

    } catch (error) {
        console.log(error)
    }
}

exports.getUsers = async (req, res) => {

    try {
        const users = await User.find()

        res.status(200).json({
            success: true,
            data: users
        })

    } catch (error) {

    }
}

exports.getUserById = async(req, res) =>{
    try {
        const user = await User.findById(req.params.id);
        if(!user){
            res.status(400).json({
                message: "user not found"
            })
        }
        
    } catch (error) {
        res.status(500).json({
            message:error.message
        })

    }
}

exports.deleteUser = async(req, res) =>{
    try {
        const user = await User.findByIdAndDelete(req.params.id);
        if(!user){
            res.status(400).json({
                message: "user not found"
            })
        }
        
    } catch (error) {
        res.status(500).json({
            message:error.message
        })

    }
}