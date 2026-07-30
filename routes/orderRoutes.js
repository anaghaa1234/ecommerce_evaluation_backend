const express = require("express");
const router = express.Router();

const { orderHistory } = require("../controllers/orderController");
const { userAuth } = require("../middleware/auth");

router.get("/orders", userAuth, orderHistory);

module.exports = router;