const express=require("express");

const app=express();

app.set("view engine","ejs");

app.use(express.urlencoded({extended:true}));

app.get("/",(req,res)=>{
    res.render("index");
});

app.post("/submit",(req,res)=>{
    console.log(req.body);
    res.send("Form Submited");
});

app.listen(8000,()=>{
    console.log("Server Started on localHost:8000");
});
