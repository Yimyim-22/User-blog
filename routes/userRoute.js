const express = require("express")
const router = express.Router()

const {
    getUsers,
    getUserById,
    registerUser,
    loginUser,
    updateUser,
    deleteUser
} = require("../controllers/userController")

const authorizationToken = require("../Middleware/authorization")
const { userValidator } = require("../Middleware/validation")

router.get("/", getUsers)

router.get("/:id", getUserById)

router.post("/register", userValidator, registerUser)

router.post("/login", loginUser)

router.put("/:id", userValidator, authorizationToken, updateUser)

router.delete("/:id", authorizationToken, deleteUser)

module.exports = router