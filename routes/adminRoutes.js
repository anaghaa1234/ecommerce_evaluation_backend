const express = require("express");

const router = express.Router();

const {
    getAllUsers,
    deleteUser,
    salesReport,
} = require("../controllers/adminController");

const { userAuth, userAuthorize } = require("../middleware/auth");

router.use(userAuth);
router.use(userAuthorize("admin"));

router.get("/users", getAllUsers);

router.delete("/user/:id", deleteUser);

router.get("/sales", salesReport);

module.exports = router;