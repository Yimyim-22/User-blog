const express = require("express")
const router = express.Router()

const {
    getPosts,
    getPostById,
    createPost,
    updatePost,
    deletePost
} = require("../controllers/postController")

const authorizationToken = require("../Middleware/authorization")
const {postValidator, validate} = require("../Middleware/validation")

router.get("/", getPosts)

router.get("/:id", getPostById)

router.post("/", postValidator, validate, authorizationToken, createPost)

router.put("/:id", postValidator, validate, authorizationToken, updatePost)

router.delete("/:id", authorizationToken, deletePost)

module.exports = router