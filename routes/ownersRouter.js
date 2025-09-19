const express = require('express');
const router = express.Router();
const ownerModel = require("../models/owner-model");

if(process.env.NODE_ENV === "development"){
    router.post("/create", async(req, res) => {
    // res.send("working");
    let owners = await ownerModel.find();
    if(owners.length > 0) 
    {
        return res
        .status(503)
        .send("you already ahve an owner");
    }

    let{fullname, email, password} = req.body;

    let createdOwner = await ownerModel.create({
    fullname , 
    email ,
    password  
    // profile,
    // cart ,
    // isAdmin ,
    // orders ,
    // gstin ,
    // contact
    })
    // res.send("we can create an owner")
    res.status(201).send(createdOwner);
})
}
router.get("/", (req, res)=>{
    res.send("hey working");
})

router.get("/all", async(req, res) => {
    try{
        let owner = await ownerModel.find();
        res.json(owner); 
    }
    catch(err){
        console.error(err);
        res.status(500).send("Server error");
    }
})

router.get("/adminPanel", async(req, res) => {
    // res.render("createproducts", {success});
    let success = req.flash("success");
    res.render("createproducts", {success});

})
// if(process.env == "development")
// {
//     console.log("hey");
// }

// console.log(process.env.NODE_ENV);




module.exports = router;