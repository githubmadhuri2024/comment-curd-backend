import express from 'express';
import {User} from '../models/User.js';
const router=express.Router();

router.get("/check-username",async(req,res)=>{
    const { username } = req.query;
try{
const user=await User.findOne({username});
    if(user){
     return res.json({ available: false, message: "Username is already taken" });

    }
    else{
//return res.json({available:true});
      return res.json({ available: true, message: "Username is available" });

    }

  }
  catch(err){
console.log(err);
return res.status(500).json({error:"server error"})
  }
});

router.get("/check-mail",async(req,res)=>{
    const { email } = req.query;
try{
const user=await User.findOne({email});
    if(user){
     return res.json({ available: false, message: "email is already taken" });

    }
    else{
//return res.json({available:true});
      return res.json({ available: true, message: "email is available" });

    }

  }
  catch(err){
console.log(err);
return res.status(500).json({error:"server error"})
  }
});

router.post("/register",async(req,res)=>{
  const{username,email,mobile,password,}=req.body;
const newUser=new User({username,email,mobile,password});
await newUser.save();
console.log({username,email,mobile,password});
res.json(newUser);
})


router.get("/check-mobile",async(req,res)=>{
  const {mobile}=req.query;
  try{
  const user= await  User.findOne({mobile});
  if(user){
    return res.json({available:false,message:"mobile is already  teken"});
  }
  else{
    return res.json({available:true,message:"mobile is availble"})
  }
}
catch(err){
  console.log(err);
  return res.status(500).json({error:"server error"});

}

})



router.post('/login',async(req,res)=>{
  const {email,password}=req.body;
  try{
    //check user exit r not 
    const user=await User.findOne({email});
    if(!user){
     return  res.status(400).json({message:"User not found"})
    }
    //check password
     if (user.password !== password) {
      return res.status(400).json({ message: "Invalid password" });
    }

    res.status(200).json({message:'login successfully',user:{email:user.email}});
  }

  catch(err){
    console.error("Login error:", err);
    res.status(500).json({ message: "Server error" });

  }
});
export default router;