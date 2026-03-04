import type { Request,Response,NextFunction } from "express";
import jwt from "jsonwebtoken"
const JWT_SECRET=process.env.JWT_SECRET
if (!JWT_SECRET) {
    throw new Error("JWT SECRET is not defined in environment variables");
}
interface UserPayload{
    id:string,
    email:string
}
 const authMiddleware=(req:Request,res:Response,next:NextFunction)=>{
    const authHeader=req.headers.authorization;
    if(!authHeader||!authHeader.startsWith("Bearer ")){
        return res.status(401).json({
            success:false,
            message:"Token is missing"
        })
    }
    const token=authHeader.split(" ")[1]
    if(!token){
        return res.status(401).json({success:false,message:"Unable to access token"})

    }
    try {
        const decoded=jwt.verify(token,JWT_SECRET) as UserPayload;
        req.user=decoded
        next()
    } catch (error:any) {
      res.status(401).json({success:false,error:error.message})
    }
}
export default authMiddleware