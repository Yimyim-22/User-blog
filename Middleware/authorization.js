const jwt = require("jsonwebtoken")

const authorizationToken = (req, res, next)=>{

    const authHeader = req.headers.authorization

    if (!authHeader) {
        return res.status(401).send("Access denied. No token provided");
    }

    const token = authHeader.split(" ")[1]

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

module.exports = authorizationToken