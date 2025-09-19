const express = require('express');
const router = express.Router();
const {registerUser, loginUser, logout} = require('../controllers/authController');
const isLoggedIN = require('../middlewares/isLoggedIN');

router.get("/", (req, res) => {
    res.send("hey work");
});

router.post("/register", registerUser);

router.post("/login", loginUser);

router.get("/logout", logout);

module.exports = router;
