const express = require('express');
const router = express.Router();
const upload = require('../config/multer-config');

const Product = require('../models/product-model');  

// router.get("/create", upload.single("image"), (req, res)=>{
//     // res.send("req.file:", req.file);
//     // res.send("req.file");
//     res.render('createProducts')
// })

router.post("/create", upload.single("image"), async (req, res) => {
    try {
        let{name, price, discount, bgColor, panelColor, textColor} = req.body;
        console.log("req.file:", req.file);   // <-- should log file now

        const product = new Product({
            name,
            price,
            discount,
            bgColor,
            panelColor,
            textColor,
            image: req.file ? req.file.buffer : null
        });

        await product.save();
        req.flash("success", "Product created successfully!");
        res.redirect('/owners/adminPanel');

    } catch (err) {
        console.error(err);
        res.status(500).send("Error creating product");
    }
});

module.exports = router;