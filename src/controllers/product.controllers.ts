import Product from "../models/product.models.js";
import type {ProductType} from "../models/product.models.js"
import type { Request,Response } from "express";
 const getProducts=async(req:Request,res:Response)=>{
    try {
        const products=await Product.find();
        res.status(200).json({success:true,message:"Products fetched successfully",data:products})
    } catch (error:any) {
        res.status(500).json({success:false,error:error.message})
    }
}
 const getProductById=async(req:Request,res:Response)=>{
    try {
        const id=req.params.id;
        const product=await Product.findById(id)
        res.status(200).json({success:true,message:"Product fetched successfully",data:product})
    } catch (error:any) {
        res.status(500).json({success:false,error:error.message})
    }
}
const addProduct=async(req:Request,res:Response)=>{
    try {
        const role=req.user?.role;
        if(role!=="admin"){
            return res.status(403).json({success:false,message:"Access denied,admin only"})
        }
        const data:ProductType=req.body;
        const product=new Product(data);
        await product.save();
        res.status(201).json({success:true,message:"Product added successfully"});
    } catch (error:any) {
        res.status(500).json({success:false,error:error.message})
    }
}
const updateProductById=async(req:Request,res:Response)=>{
    try {
        const role=req.user?.role;
        if(role!=="admin"){
            return res.status(403).json({success:false,message:"Access denied,admin only"})
        }
        const id=req.params.id;
        const updatedData=req.body;
        const updatedProduct=await Product.findByIdAndUpdate(id,updatedData,{returnDocument:'after'})
        if(!updatedProduct){
            return res.status(400).json({success:false,message:"Unable to update product"})
        }
        res.status(200).json({success:true,message:"Product updated successfully",updatedProduct:updatedProduct})
    } catch (error:any) {
        res.status(500).json({success:false,error:error.message})
    }
}
const deleteProductById=async(req:Request,res:Response)=>{
    try {
        const role=req.user?.role;
        if(role!=="admin"){
            return res.status(403).json({success:false,message:"Access denied,admin only"})
        }
        const id=req.params.id;
        
        const deletedProduct=await Product.findByIdAndDelete(id)
        if(!deletedProduct){
            return res.status(400).json({success:false,message:"Unable to delete product"})
        }
        res.status(200).json({success:true,message:"Product deleted successfully"})
    } catch (error:any) {
        res.status(500).json({success:false,error:error.message})
    }
}
export {addProduct,getProducts,getProductById,updateProductById,deleteProductById}