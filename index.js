const e = require("express");
const express=require("express")
const app=express()
const mongoose=require("mongoose")
const hbs=require("hbs")
app.use(express.urlencoded({extended:true}))
app.set("view engine","hbs")
app.set("views","./views")

mongoose.connect("mongodb://localhost:27017/", { useNewUrlParser: true, useUnifiedTopology: true })
.then(() => console.log("Connected to MongoDB"))
.catch(err => console.error("Could not connect to MongoDB", err));  

const userSchema=new mongoose.Schema({
    id:Number,
    name:String,
    stock:String,
    price:Number
})  
const User=mongoose.model("User",userSchema)
app.get("/",async(req,res)=>{
    const users=await User.find()
    res.render("home", {users}    )

})
app.get("/register",(req,res)=>{
    res.render("register")
})
app.listen(3000,()=>{
    console.log("Server is running on port 3000")
})