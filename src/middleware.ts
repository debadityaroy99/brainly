import { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken"
import { jwt_secret } from "./config.js"
export const middleware=(req:Request,res:Response,next:NextFunction)=>{
     const token=req.headers["authorization"]
        if(token){
            try{
                var decoded = jwt.verify(token, jwt_secret);   
                //@ts-ignore 
                req.userId=decoded.userId 
                next()
            }catch(error){
                res.status(403).json({"message":"access denied!"})
            }
        }else{
            res.status(303).json({"message":"token is empty"})
        }
}