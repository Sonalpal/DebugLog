require("dotenv").config();
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const express = require("express");
const mongoose = require("mongoose");
const app = express();
app.use(express.json());
const port = process.env.PORT || 3000;


const noteSchema = mongoose.Schema({
  title: String,
  content: String,
  userId:{type:mongoose.Schema.Types.ObjectId,ref:"user"},
  createdAt: { type: Date, default: Date.now },
});

const userSchema = mongoose.Schema({
  name:String,
  email:{type:String,unique:true},
  password:String,
  createdAt:{type:Date,default:Date.now}
});
const User = mongoose.model("user",userSchema);
const Note = mongoose.model("Note", noteSchema);
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("Connected successfully");

    app.listen(port, () => {
      console.log("server listening at ", port);
    });
  })
  .catch((err) => {
    console.log(err);
  });

app.use((req, res, next) => {
  const date = new Date();
  console.log(`${req.method} ${req.url} -   ${date.toLocaleTimeString()}`);

  next();
});

const tokenMiddleware = (req, res, next)=>{
  try{
       const token = req.headers.authorization?.split(" ")[1];
       if(!token){
        return res.status(401).json("Token is not provided");
       }
       const decoded =jwt.verify(token , process.env.JWT_SECRET);
       req.user = decoded;
       next();
      }catch(err){
        console.log(err);
        return res.status(401).json({ message: "Invalid token" });
  }
}




app.get("/notes", tokenMiddleware ,async (req, res) => {
  const notes = await Note.find({userId:req.user.userId});
  res.json({ message: "Here are your notes", notes });
});

app.post("/notes", tokenMiddleware , async (req, res) => {
  if (!req.body || Object.keys(req.body).length === 0)
    return res.status(400).json("invalid content");
  const note = new Note({...req.body,userId:req.user.userId});
  await note.save();
  res
    .status(201)
    .json({ message: "you posted the note successfully at ", note });
});

app.put("/notes/:id",tokenMiddleware , async (req, res) => {
  const note = await Note.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
  });
  if (!note) return res.status(404).json("Not found");
  res.json({ message: "edited successfully", note });
});

app.delete("/notes/:id", tokenMiddleware ,async (req, res) => {
  const note = await Note.findByIdAndDelete(req.params.id);
  if (!note) return res.status(404).json("Not found");

  res.json({ message: "deleted successfully" });
});


app.post("/auth/signup",async (req,res)=>{
 const {name,email,password}= req.body;
 console.log(name,email,password);
 if(!name || !email || !password){
  return res.status(400).json("invalid content");
 }

 const existingUser = await User.findOne({ email });
  if(existingUser){
    console.log("already registered");
     return res.status(400).json({message:"Email Already registered"});
  }
    const hashedpassword = await bcrypt.hash(password, 10);
    const newuser = new User({name,email,password:hashedpassword});
    await newuser.save()
    res.status(201).json("User registered successfully");
    

  
});

app.post("/auth/login", async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json("Every field is required");
  }

  
  const existingUser = await User.findOne({ email });

  if (!existingUser) {
     return  res.status(404).json({message:"User doesn't exist"});
    
  }
     const isMatch = await bcrypt.compare(password, existingUser.password);

     if (!isMatch) {
    return res.status(401).json("Invalid credentials");
     }
    const token = jwt.sign(
      {userId:existingUser._id},
       process.env.JWT_SECRET,
       {expiresIn:"7d"}
    );
    return res.status(200).json({message:"user succesfully logged in",token});




});