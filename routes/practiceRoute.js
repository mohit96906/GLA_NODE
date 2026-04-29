
const express = require("express");

const router = express.Router();

const userController = require("../controller/practiceController")

router.use("/getUser/:id" , userController.getUser);
router.use("/addUser" , userController.addUser);

module.exports  = router;