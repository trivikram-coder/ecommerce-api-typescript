import type { Request,Response } from 'express';
import jwt from "jsonwebtoken"
import bcrypt from 'bcryptjs';
import type { UserType } from '../models/user.models.js';
import User from '../models/user.models.js';
import dotenv from "dotenv"
dotenv.config()
const JWT_SECRET=process.env.JWT_SECRET
if (!JWT_SECRET) {
    throw new Error("JWT SECRET is not defined in environment variables");
}
export const registerUser=async(req:Request,res:Response)=>{
    try {
        const user:UserType=req.body;
       
        const{userName,mobileNumber,role,email,password}=user
        const existsUser=await User.findOne({email})
        if(existsUser){
            return res.status(409).json({success:false,message:"User already exists please login"})
        }
        const hashpass=await bcrypt.hash(password,10)
        const saveUser=new User({userName,mobileNumber,role,email,password:hashpass})
        await saveUser.save()
        
        const token=jwt.sign({
            id:saveUser._id,
            role:role,
            email:saveUser.email
        },JWT_SECRET,{expiresIn:"3d"})
        res.status(200).json({
            success:true,
            message:"User registered successfully",
            token:token
        })
    } catch (error:any) {
        res.status(500).json({error:error.message})
    }
    
}
export const login=async(req:Request,res:Response)=>{
    try {
        const {email,password}=req.body;
        const user=await User.findOne({email})
        if(!user){
            return res.status(404).json({success:false,message:"User not found"})
        }
        const isMatch=await bcrypt.compare(password,user.password);
        if(!isMatch){
            return res.status(400).json({success:false,message:"Invalid password"})
        }
        const token=jwt.sign({id:user._id,role:user.role,email:user.email},JWT_SECRET,{expiresIn:"3d"})
        res.status(200).json({success:true,message:"Login successful",token:token})
    } catch (error:any) {
         res.status(500).json({error:error.message})
    }
}
export const profile=async(req:Request,res:Response)=>{
    try {
        const id=req.user?.id

        const user=await User.findById(id).select("-password");
        res.status(200).json({success:true,message:"User fetched successfully",user:user})
    } catch (error:any) {
        res.status(500).json({error:error.message})
    }
}