const express = require("express");
const User = require("../model/User")
const jwt = require("jsonwebtoken");
const { mongo } = require("mongoose");
const { use } = require("../routes/userRoutes");


const userLogin = async (req,res)=>{
    const {email,password}  = req.body;
    const user = await User.findOne({email});
    if(!user)
    {
        return res.json({message:"User not exist"});
    }
    if(password!=user.password)
    {
        return res.json({message:"Password is incorrect"});
    }
    const token = jwt.sign({email:user.email},"ABCD",{expiresIn: "7d" });
    if(!token){
        return res.json({message:"token invalid"});
    }
    console.log(token)
    res.status(200).json({token});
}

const userRegister = async (req,res)=>{
    const {name,email,password} = req.body;
    const existUser = await User.findOne({email});
    if(existUser)
    {
        return res.json({message:"User already registred"});
    }
    if(password.length<6)
    {
        return res.json({message:"Password should be 6 alph-character"})
    }
    const newUser =  new User({name,email,password});
    const user = await newUser.save();
    res.json({message:"New User created"},user);

}

module.exports = {
    userLogin,
    userRegister
}
