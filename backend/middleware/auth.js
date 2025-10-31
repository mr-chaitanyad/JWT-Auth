const jwt = require("jsonwebtoken")
const express = require("express")
const router = express.Router();

function authenticate(req,res,next){
    const authHeader = req.headers["authorization"];
    const token = authHeader && authHeader.split(" ")[1];
    if(!token)
    {
        return res.status(401).json({message:"Access denied! No token found."});
    }        
    try{
        const verify = jwt.verify(token,"ABCD");
        req.user = verify;
        next();
    }
    catch(err)
    {
        console.log(err);
        res.status(400).json({ message: "Invalid or expired token." });
    }
}

module.exports = authenticate;