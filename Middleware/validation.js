const { body, validationResult } = require("express-validator")

const userValidator = [
    body("email").notEmpty().withMessage("Email needed"),
    body("password").notEmpty().withMessage("Password needed")
]

const postValidator = [
    body("title").notEmpty().withMessage("Title needed"),
    body("body").notEmpty().withMessage("Body needed")
]

const validate = (req, res, next)=>{
    const errors = validationResult(req)
    if (!errors.isEmpty()) {
        return res.status(400).json({errors: errors.array()})
    }

    next()
}

module.exports = {userValidator, postValidator, validate}
