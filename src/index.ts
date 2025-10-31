import express, { Request, Response } from "express"
import mongoose from "mongoose"
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"
import { user,content,tag,link } from "./db.js"
const app=express()
import {z} from "zod"
import { middleware } from "./middleware.js"
import { jwt_secret } from "./config.js"

app.use(express.json())


app.post("/signup",async (req,res)=>{
    const username=z.string().min(3).parse(req.body.username)
    const password=z.string().min(3).parse(req.body.password)
    const hashedPassword=await bcrypt.hash(password,2)

    await user.create({
        username:username,
        password:hashedPassword
    })
    res.json({"message":"user created successfully"})   
})

app.post("/signin", async (req, res) => {
  try {
    const username = z.string().min(3).parse(req.body.username);
    const password = z.string().min(3).parse(req.body.password);

    const userDetails = await user.findOne({ username: username });

    if (!userDetails) {
      return res.status(401).json({ message: "Access denied: user not found" });
    }

    const match = await bcrypt.compare(password, userDetails.password);
    if (!match) {
      return res.status(401).json({ message: "Access denied: wrong password" });
    }

    const token = jwt.sign(
      { userId: userDetails._id },
      jwt_secret
    );

    return res.status(200).json({
      message: "Signin successful",
      token,
      user: {
        userId: userDetails._id,
      },
    });
  } catch (error) {
    if(error instanceof z.ZodError){
        console.log(error)
        const issue=error.issues[0]?.message || "invalid input"
        res.status(303).json({"message":issue})
    }
    console.error(error)
    res.status(403).json({"message":"server error"})
  }
});

app.post("/addcontent",middleware,async (req,res)=>{
  //@ts-ignore
    const link=req.body.link
    const type=req.body.type
    const title=req.body.title

    await content.create({
      link:link,
      type:type,
      title:title,
      //@ts-ignore
      userId:req.userId,
      tags:[]
    })
    res.json({"message":"content created!"})
})

app.get("/content",middleware,async (req:Request,res:Response)=>{
    //@ts-ignore
    const userId=req.userId
    const cont=await content.find({userId:userId}).populate("userId")
    res.json(cont)
})

//delete route

app.listen(3000)

