const User = require("../models/User");
const Order = require("../models/Order");

exports.getAllUsers = async (req, res) => {

    const users = await User.find();

    res.json(users);

};

exports.deleteUser = async (req, res) => {

    await User.findByIdAndDelete(req.params.id);

    res.json({
        success: true,
        message: "User Deleted"
    });

};

exports.salesReport = async (req, res) => {

    const orders = await Order.find();

    let total = 0;

    orders.forEach(order => {

        total += order.totalAmount;

    });

    res.json({

        Orders: orders.length,

        Revenue: total

    });

};