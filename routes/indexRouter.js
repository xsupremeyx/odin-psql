const { Router } = require("express");
const indexRouter = Router();

// import controllers
const indexController = require("../controllers/indexController");

// define routes
indexRouter.get("/delete", indexController.getDelete);
indexRouter.get("/", indexController.getIndex);

module.exports = indexRouter;