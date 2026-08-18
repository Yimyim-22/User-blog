const Post = require("../models/Post")

const getPosts = async(req, res)=>{
    const posts = await Post.find().populate("author")

    res.json(posts)
}

const getPostById = async(req, res)=>{
    const post = await Post.findById(req.params.id).populate("author")

    if (!post) {
        return res.send("Post doesnt exist")
    }

    res.json(post)
}

const createPost = async (req, res) => {
    try {
        const post = await Post.create({
            title: req.body.title,
            body: req.body.body,
            author: req.user.id
        })

        return res.send("Post successfully created")

    } catch (error) {
        res.send(error.message)
    }
}

const updatePost = async (req, res) => {
    try {
        const post = await Post.findById(req.params.id)

        if (!post) {
            return res.send("Post doesnt exist")
        }

        if (post.author.toString() !== req.user.id) {
            return res.send("Cannot edit another user's post")
        }

        const updatedPost = await Post.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        )

        res.json(updatedPost)

    } catch (error) {
        res.send(error.message)
    }
}


const deletePost = async (req, res) => {
    try {
        const post = await Post.findById(req.params.id)

        if (!post) {
            return res.send("Post doesnt exist")
        }

        if (post.author.toString() !== req.user.id) {
            return res.send("Cannot delete another user's post")
        }

        await Post.findByIdAndDelete(req.params.id)

        res.send("Post successfully deleted")

    } catch (error) {
        res.send(error.message)
    }
}

module.exports = {
    getPosts,
    getPostById,
    createPost,
    updatePost,
    deletePost
}