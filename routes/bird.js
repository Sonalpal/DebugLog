const express = require("express");

const router = express.Router();

router.get("/",(req,res)=>{
    res.send("Hello i am inside bird get rwquest");
})
router.post("/birds",(req,res)=>{
    res.send("Hello i am inside bird post rwquest");
})
router.put("/birds/:id",(req,res)=>{
    res.send("Hello i am inside bird put rwquest");
})
router.delete("/birds/:id",(req,res)=>{
    res.send("Hello i am inside bird delete rwquest");
})

module.exports=router;