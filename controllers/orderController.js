exports.orderHistory = async (req, res) => {

    const orders = await Order.find({

        user: req.user.id

    }).populate("products");

    res.json({

        success: true,

        orders

    });

};