const userModel = require('../models/user-model');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { generateToken } = require('../utils/generateToken');

module.exports.registerUser = async(req, res) => {
    try {
        let { email, fullname, password } = req.body;

        let user = await userModel.findOne({email : email});
        if(user)  return res.status(401).send("You already have an account")

        // bcrypt callbacks
        bcrypt.genSalt(10, (err, salt) => {
            if (err) return res.send("salt error: " + err.message);

            bcrypt.hash(password, salt, async (err, hash) => {
                if (err) return res.send("hash error: " + err.message);
                else {
                    try {
                        let user = await userModel.create({
                            email,
                            password: hash,
                            fullname
                        });

                        let token = generateToken(user);
                        // Or using jwt directly:
                        // let token = jwt.sign({ email, id: user._id }, "shhshh");

                        res.cookie("token", token);
                        res.send("User created successfully");
                    } catch (dbErr) {
                        return res.send("DB error: " + dbErr.message);
                    }
                }
            }); 
        }); 

    } catch (err) {
        console.log("UserRouter err:");
        console.log(err.message);
        res.status(500).send("Error: " + err.message);
    }
};

module.exports.loginUser = async(req, res) => {
    try{
        let {email, password} = req.body;

    let user = await userModel.findOne({email : email});
    if(!user){
        res.flash("error", "email or password incorrect");
        return res.redirect('/');
    }

    bcrypt.compare(password, user.password, (err, result)=>{
        if(result)
        {
            let token = generateToken(user);
            res.cookie("token", token);
            res.redirect("/shop");
        }
        else{
            res.flash("error", "email or password incorrect");
            return res.redirect('/');
        }
    })
    }
    catch(err){
        console.log("login error:");
        console.log(err.message);
        return res.status(500).send("Error: " + err.message);

    }

}

module.exports.logout = async(req, res) => {
    res.cookie("token", "");
    res.redirect('/');
};
