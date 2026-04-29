const express = require("express");

const router = express.Router();


const userAuth = require("../controller/userAuth");



router.post("/register" , userAuth.register);

router.get("/login" , userAuth.login);


module.exports = router;
