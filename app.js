const express = require('express')
const app = express()
app.use(express.json())

const userRoutes = require("./routes/userRoute")
const postRoutes = require("./routes/postRoute")

app.use("/users", userRoutes)
app.use("/posts", postRoutes)

module.exports = app