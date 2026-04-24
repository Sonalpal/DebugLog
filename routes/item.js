const express = require("express");
const router = express.Router();
router.use(express.json());
const {randomUUID}=require("crypto");
let notes={};
router.use(express.json);


router.get("/",(req,res)=>{
  res.json(notes);
})
router.get("/:id", (req, res) => {
  const item  = notes[req.params.id];
 
  res.json(item);
});
router.post("/items", (req, res) => {
  const id = randomUUID();
  if(!req.body ||Object.keys(req.body).length===0)res.status(400).json("Body should contain some content");
  notes[id]=req.body;
  res.json("you successfully saved the notes",id);
});
router.put("/items/:id", (req, res) => {
  res.send(`you updated a note with id : ${req.params.id}`);
});
router.delete("/items/:id", (req, res) => {
    res.send(`you deleted  a note  with id : ${req.params.id}`);
});

module.exports = router;
