const User = require("../models/userModel");

const bcrypt = require("bcryptjs");

const generateToken = require("../utils/generateTokens");


exports.register = async (req, res)=>{
    const {name ,email ,password} = req.body;

    const userExist  = await User.findOne({email});

    if(userExist){
        return res.status(400).json({
            message:"User Already Exist",
        })
    }

    const hashedPassword = await bcrypt.hash(password ,10);

    const user  = await User.create({
        name,
        email,
        password:hashedPassword,
    });

    res.json({
        message:" User create Successfully"
    });
};


exports.login  = async (req,res)=>{
    const{email ,password} = req.body;

    const user = await User.findOne({email});
    if(!user){
        return res.status(400).json({
            message:"User not Found"
        })
    } 

    const isMatch = await bcrypt.compare(password , user.password);
    if(!isMatch) {
        return res.status(400).json({
            message:"Invalid Password"
        })
    }

    const token = generateToken(user);

    res.json({user ,token});
}




