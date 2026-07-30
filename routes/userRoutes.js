const express = require("express");
const{userRegister, getAllUsers, userLogin, updateUserCredentials, dashboard } = require("../controllers/userController");
const {userAuth, userAuthorize} = require("../middleware/auth");
const router = express.Router();

function sampleMiddleware(req, res, next){
    console.log("Inside SampleMiddleware");
    next();
    
}

router.route("/register").post(sampleMiddleware, userRegister);
router.route("/login").post(userLogin);
router.get("/all", userAuth, userAuthorize("admin"), getAllUsers);
router.route("/change-role/:id").patch(updateUserCredentials);
router.get("/dashboard",userAuth,dashboard);


module.exports = router;

