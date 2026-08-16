const User = require("../models/User");
const bcrypt = require("bcryptjs")
const jwt = require("jsonwebtoken");

exports.signup = async (req, res) => {
    try{
        const {name , email , password} = req.body;

        const existingUser = await User.findOne({email});
        if(existingUser){
            return res.status(400).json({message : "User already exist"});
        }

        const hashedPassword = await bcrypt.hash(password , 10);

        const newUser = new User({name , email , password : hashedPassword});
        await newUser.save();

        res.status(201).json({message : "User created Successfully"});
    } catch (error){
        res.status(500).json({message : error.message});
    }
};

exports.login = async (req , res) => {
  try{
    const {email , password} = req.body;

    const userExist = await User.findOne({email});
    if(!userExist){
        return res.status(404).json("user not found");
    }

    const comparing = await bcrypt.compare(password , userExist.password)

    if(!comparing){
        return res.json("invalid credentials");
    }
       const token =  jwt.sign({
            id : userExist._id
        },
    process.env.JWT_SECRET,
    {expiresIn : "7d"}
    );

res.status(200).json({message : "Login successful" , token});
  } catch (error){
    res.status(500).json({message : error.message});
  }
};