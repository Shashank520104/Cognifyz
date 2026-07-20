const express=require("express");

const app=express();

const users=[];

app.set("view engine","ejs");

app.use(express.urlencoded({extended:true}));

app.get("/",(req,res)=>{
    res.render("index");
});

app.post("/submit",(req,res)=>{

    const {
    name,
    email,
    phone,
    age,
    password,
    confirmPassword,
    gender
} = req.body;


    if(!name||name.length<3)
    {
        return res.render("index",{error:"Name must be at least 3 characters",success:null});
    }

    if(!email || !email.includes("@"))
    {
        return res.render("index",{
            error:"Enter a valid Email",
            success:null
        });
    }

    if(!phone || phone.length!==10)
    {
        return res.render("index",{
            error:"Phone number must be 10 digits",
            success:null
        });
    }
    if(!age ||age<18)
    {
        return res.render("index",{
            error:"Age must be 18 or above",
            success:null
        });
    }

    if(!password||password.length<6)
    {
        return res.render("index",{
            error:"Password must be atleast 6 characters",
            success:null
        });
    }

    if(password!==confirmPassword)
    {
        return res.render("index",{
            error:"Password do not match",
            success:null
        });
    }

    if(!gender)
    {
        return res.render("index",{
            error:"Please select gender",
            success:null
        });
    }

    users.push({
        name,
        email,
        phone,
        age,
        gender
    });

    console.log(users);

    res.render("index",{
        error:null,
        success:"Form submitted successfully"
    });
});

app.listen(8000,()=>{
    console.log("Server Started on localHost:8000");
});
