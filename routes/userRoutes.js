const express = require('express');
const router = express.Router();
const userController = require('../controller/userControoler');
const authController = require("../controller/authController");


router.post("/add/users", userController.addUser); 

router.get("/user" , userController.getUser);


router.get("/login" , authController.getToken);


module.exports = router;
