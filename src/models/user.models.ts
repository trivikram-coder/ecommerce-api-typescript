import mongoose,{Schema,Model, model} from "mongoose";
export interface UserType{
    userName:string,
    mobileNumber:number,
    email:string,
    role:"user" | "admin",
    password:string
}
const schema=new Schema<UserType>({
    userName:{
        type:String,
        required:true,
        trim:true
    },
    mobileNumber:{
        type:Number,
        required:true
     },
     role:{
        type:String,
        required:true
     },
     email:{
        type:String,
        required:true
     },
     password:{
        type:String,
        required:true
     }
},{timestamps:true})
const userModel=model<UserType>("users",schema)
export default userModel;