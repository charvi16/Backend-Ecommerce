const express = require('express');
const isLoggedIN = require('../middlewares/isLoggedIN');
const Product = require('../models/product-model');
const userModel = require('../models/user-model');
const router = express.Router();

router.get('/', (req, res) => {
    let error = req.flash("error");
    res.render("index", {error, loggedIN : false});
})

router.get("/shop", isLoggedIN, async(req, res) => {
    let products = await Product.find(); 
    let success = req.flash("success", "Added to Cart");
    res.render("shop", {products, success}); 
})

router.get("/addtocart/:id", isLoggedIN, async(req, res) => {
    try {
        const user = await userModel.findOne({ email: req.user.email });
        if (!user) {
            req.flash("error", "User not found");
            return res.redirect("/shop");
        }

        // Check if product already in cart
        const existingItem = user.cart.find(item => item.product.toString() === req.params.id);
        if (existingItem) {
            existingItem.quantity += 1; // increment quantity
        } else {
            user.cart.push({ product: req.params.id, quantity: 1 });
        }

        await user.save();
        req.flash("success", "Added to Cart");
        res.redirect("/shop");
    } catch (err) {
        console.error(err);
        req.flash("error", "Could not add to cart");
        res.redirect("/shop");
    }
});

router.get("/cart", isLoggedIN, async (req, res) => {
    try {
        // get logged in user with cart populated
        let user = await userModel.findOne({ email: req.user.email })
                                  .populate("cart.product");

        if (!user) {
            req.flash("error", "User not found");
            return res.redirect("/shop");
        }

        let cartProducts = user.cart;

        console.log(cartProducts.map(c => ({
    id: c.product._id,
    name: c.product.name,
    price: c.product.price,
    qty: c.quantity
})));

        const total = cartProducts.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

        res.render("cart", { cartProducts, total, success: req.flash("success")[0], error: req.flash("error")[0] });
    } catch (err) {
        console.error(err);
        req.flash("error", "Something went wrong");
        res.redirect("/shop");
    }
});

router.get("/cart/increment/:id", isLoggedIN, async (req, res) => {
    const user = await userModel.findOne({ email: req.user.email });
    const item = user.cart.find(i => i.product.toString() === req.params.id);
    if (item) item.quantity += 1;
    await user.save();
    res.redirect("/cart");
});

router.get("/cart/decrement/:id", isLoggedIN, async (req, res) => {
    const user = await userModel.findOne({ email: req.user.email });
    const itemIndex = user.cart.findIndex(i => i.product.toString() === req.params.id);
    if (itemIndex !== -1) {
        if (user.cart[itemIndex].quantity > 1) {
            user.cart[itemIndex].quantity -= 1;
        } else {
            // Remove item if quantity becomes 0
            user.cart.splice(itemIndex, 1);
        }
    }
    await user.save();
    res.redirect("/cart");
});

router.get('/logout', (req, res) => {
    res.render('/');

})

module.exports = router;