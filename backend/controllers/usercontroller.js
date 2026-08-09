const user = require("../models/usermodel")
const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken")

const register = async (req,res)=>{
    
    const {name,email,password} =req.body;
    const hashedpassword = await bcrypt.hash(password,10);
    user.register(name,email,hashedpassword,(err,result)=>{
        if(err){
            return res.status(500).json({
                message:"Unable to connect to database"
            })
        }
        res.status(201).json({
            message:"Registered successfully"
        })
    })
}

const login = async (req,res)=>{
    const{email,password}=req.body;
    user.findbyemail(email,async (err,result)=>{
        if(err){
            return res.status(500).json({
                message:"Unable to connect to database"
            })
        }
        if(result.length==0){
            return res.status(404).json({
                message:"User not found"
            })
        }

        const user = result[0];
        const check = await bcrypt.compare(password,user.password);
        const token = jwt.sign(
                {
                    id:user.id,
                    email:user.email
                },
                process.env.JWT_SECRETKEY,
                {
                    expiresIn:"1h"
                }
        )
        if(check){
            return res.status(200).json({
                message:"Log in Successfull",
                token

            })
            
        }
        if(!check){
            return res.status(401).json({
                message:"Invalid password"
            })
        }
    })

}

module.exports={
    register,login
}