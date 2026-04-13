const { Router } = require("express");
const newRouter = Router();

// import controllers
const newController = require("../controllers/newController");

// define routes

newRouter.get("/", newController.getForm);
newRouter.post("/", newController.postForm);

module.exports = newRouter;