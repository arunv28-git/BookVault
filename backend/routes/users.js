const express = require("express");
const router=express.Router();
const usercontroller=require("../controllers/usercontroller")
router.post("/signup", usercontroller.register);
router.post("/register", usercontroller.register);
router.post("/login", usercontroller.login);

module.exports = router;