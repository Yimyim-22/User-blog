const User = require("../models/User")
const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken")


const getUsers = async(req, res)=>{
    const users = await User.find()

    res.json(users)
}

const getUserById = async(req, res)=>{
    const user = await User.findById(req.params.id)

    if (!user) {
        return res.send("User doesnt exist")
    }

    res.json(user)
}

const registerUser = async(req, res)=>{
        try {
        const salt = await bcrypt.genSalt()
        const hashedPassword = await bcrypt.hash(req.body.password, salt)

        const user = await User.create({
            email: req.body.email,
            password: hashedPassword
        })

        res.send("User created successfully")

    } catch (error) {
        res.send(error.message)
    }
}

const loginUser = async(req, res)=>{
    const user = await User.findOne({
        email: req.body.email
    }).select("+password")

    if (user == null) {
        return res.send("Cannot find user")
    }

    try {
        if (await bcrypt.compare(req.body.password, user.password)) {

            const token = jwt.sign(
                { id: user._id },
                process.env.JWT_SECRET,
                { expiresIn: "1h" }
            )

            res.json(token)

        } else {
            res.send("Wrong password")
        }

    } catch (error) {
        res.send(error.message)
    }
}

const updateUser = async(req, res)=>{
    try {
        if (req.user.id !== req.params.id) {
            return res.send("You cannot edit another user's profile")
        }

        const user = await User.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        )

        res.json(user)

    } catch (error) {
        res.send(error.message)
    }
}

const deleteUser = async(req, res)=>{
    try {
        if (req.user.id !== req.params.id) {
            return res.send("You cannot delete another user's profile")
        }

        const user = await User.findByIdAndDelete(req.params.id)

        res.send("User deleted successfully")

    } catch (error) {
        res.send(error.message)
    }
}

module.exports = {
    getUsers,
    getUserById,
    registerUser,
    loginUser,
    updateUser,
    deleteUser
}