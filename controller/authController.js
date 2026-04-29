const jwt = require("jsonwebtoken");
require("dotenv").config();
const jwtToken = process.env.jwtToken;

exports.getGenerateToken = (req,res)=>{
    const{username ,email} = req.query;
    const token =jwt.sign({username:username ,email},jwtToken);
    res.json(token);
}

