const dns = require("dns");
dns.setServers(["8.8.8.8", "8.8.4.4"]);
require('dotenv').config();

const mongoose = require('mongoose')
const express = require('express')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')
const {body, validationResult} = require("express-validator")

const User = require("./models/User")
const Post = require("./models/Post")

const app = express()
app.use(express.json())

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URL);
        console.log("MongoDB Connected");
    } catch(error) {
        console.log(error);
    }
}
connectDB();

const authorizationToken = (req, res, next)=>{

    const authHeader = req.headers.authorization

    //console.log("Header:", authHeader)

    if (!authHeader) {
        return res.status(401).send("Access denied. No token provided");
    }

    const token = authHeader.split(" ")[1]

    //console.log("Token:", token)

    if (!token) {
        return res.status(401).send("Access denied. No token provided");
    }

    try {
        const decode = jwt.verify(token, process.env.JWT_SECRET)

        req.user = decode

        next()

    } catch (error) {
        console.log(error.message)
        res.send("Invalid token")
    }
}

const userValidator = [
    body("email").notEmpty().withMessage("Email needed"),
    body("password").notEmpty().withMessage("Password needed")
]
const postValidator = [
    body("title").notEmpty().withMessage("Title needed"), 
    body("body").notEmpty().withMessage("Body needed")
]

app.get("/users", async(req, res)=>{
    const users = await User.find()

    res.json(users)
})

app.get("/users/:id", async(req, res)=>{
    const user = await User.findById(req.params.id)

    if (!user) {
        res.send("User doesnt exist")
    }

    res.json(user)
})

app.get("/posts", async(req, res)=>{
    const posts = await Post.find().populate("author", "-password")
    res.json(posts)
})

app.get("/posts/:id", async(req, res)=>{
    const post = await Post.findById(req.params.id).populate("author", "-password")

    if (!post) {
        res.send("Post doesnt exist")
    }

    res.json(post)
})

app.post("/users/register", userValidator, async(req, res)=>{
   
   const errors = validationResult(req)
   if (!errors.isEmpty()) {
        return res.status(400).json({
        errors: errors.array()
    })
   }
   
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
})

app.post("/users/login", async(req, res)=>{
    const user = await User.findOne({email:req.body.email})
    if (user == null) {
        return res.send('Cannot find user')
    }
    try {
        if(await bcrypt.compare(req.body.password, user.password)){
            const token = jwt.sign({id: user._id}, process.env.JWT_SECRET, {expiresIn: "1h"})
            res.json(token)
        } else{
            res.send("Wrong password")
        }
    } catch (error) {
        res.send(error.message)
    }
})

app.put("/users/:id", userValidator, authorizationToken, async(req, res)=>{
    const errors = validationResult(req)
    if (!errors.isEmpty()) {
        return res.status(400).json({
        errors: errors.array()
    })
    }

    try {
        if (req.user.id !== req.params.id) {
            return res.send("You cannot edit another user's profile")
        }

        const user = await User.findByIdAndUpdate(req.params.id, req.body, {new: true})
        res.json(user)

    } catch (error) {
        res.send(error.message)
    }
})

app.delete("/users/:id", authorizationToken, async (req, res)=>{
   
     try {
        if (req.user.id !== req.params.id) {
            return res.send("You cannot delete another user's profile")
        }

        const user = await User.findByIdAndDelete(req.params.id)
        res.send("User deleted successfully")
        console.log(user)
    } catch (error) {
        res.send(error.message)
    }
})

app.post("/posts", postValidator, authorizationToken, async (req, res)=>{
    const errors = validationResult(req)
    if (!errors.isEmpty()) {
        return res.status(400).json({
        errors: errors.array()
    })
    }

    try {
        const post = await Post.create({
            title: req.body.title, 
            body: req.body.body, 
            author: req.user.id
        })

       return res.send("Post successfully created")
    } catch (error) {
         
    }

})

app.put("/posts/:id", postValidator, authorizationToken, async (req, res)=>{

   const errors = validationResult(req)
    if (!errors.isEmpty()) {
        return res.status(400).json({
        errors: errors.array()
    })
    } 
    try {
         const post = await Post.findByIdAndUpdate(req.params.id, req.body, {new: true})

        if (post.author.toString() !== req.user.id) {
            return res.send("Cannot edit another user's post")
         }

         res.send(post)

    } catch (error) {
        res.send(error.message)
    }
})

app.delete("/posts/:id", authorizationToken, async (req, res)=>{
    
    try {
         const post = await Post.findByIdAndDelete(req.params.id)

        if (post.author.toString() !== req.user.id) {
            return res.send("Cannot delete another user's post")
         }

         res.send("Post successfully deleted")

    } catch (error) {
        res.send(error.message)
    }
})

app.listen(5000, ()=>{console.log("Server running...on PORT 5000")})