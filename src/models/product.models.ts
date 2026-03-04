import mongoose,{Schema, model} from "mongoose";
export interface ProductType{
    name:string,
    description:string,
    price:number,
    category:string,
    stock:number,
    images:string,
    createdBy:string
}
const productSchema=new Schema<ProductType>({
    name:{
         type:String,
        required:true
    },
    description:{
         type:String,
        required:true
    },
    price:{
         type:Number,
        required:true
    },
    category:{
         type:String,
        required:true
    },
    stock:{
         type:Number,
        required:true
    },
    images:{
         type:String,
        required:true
    },
    createdBy:{
        type:String,
        required:true
    }
},{timestamps:true})
const productModel=model<ProductType>("products",productSchema)
export default productModel