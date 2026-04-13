const { body, validationResult, matchedData } = require("express-validator");
const alnumSymbolError = "Username must be alphanumeric or contain symbols - and _ only";
const lengthError = "Username must be between 3 and 20 characters long";
const db = require("../db/queries");

const validateUser = [
    body("userName")
        .trim()
        .isLength({ min: 3, max: 20 }).withMessage(lengthError)
        .matches(/^[a-zA-Z0-9_-]+$/).withMessage(alnumSymbolError),
];

const postForm = [
    validateUser,
    async (req,res,next) => {
        try{
            const errors = validationResult(req);
            if(!errors.isEmpty()){
                return res.status(400).render("form", {
                    title: "Create user",
                    errors: errors.array(),
                    data: req.body,
                });
            }
            const { userName } = matchedData(req);
            await db.insertUsername(userName);
            res.redirect("/");
        }
        catch(error){
            next(error);
        }
    }
]

async function getForm (req, res, next){
    try {
        res.render("form", {
            title: "Create user",
            data: {},
        });
    }
    catch (error) {
        next(error);
    }
}

module.exports = {
    getForm,
    postForm,
}