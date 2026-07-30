const { getToken } = require("../middleware/auth");
const User = require("../models/User");

exports.userRegister = async (req, res) => {
    try {
        const { fullName, email, password } = req.body;
        if (!fullName || !email || !password) {
            return res.status(400).json({
                success: false,
                message: "please fill all data",
            });
        }
        const user = await User.create(req.body);

        res.status(201).json({
            success: true,
            message: "User Registered Successfully",
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });

    }
}
exports.getAllUsers = async (req, res) => {
    try {
        const users = await User.find();
        if (!users) {
            return res.status(404).json({
                success: false,
                message: "Users not found",
            });

        }

        res.status(200).json({
            success: true,
            users
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });

    }
}
exports.userLogin = async (req, res) => {
    try {

        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "Email or password is missing",
            });
        }

        const user = await User.findOne({ email });

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found",
            });
        }
        const isMatch = await user.comparePassword(password);

        if (!isMatch) {
            return res.status(401).json({
                success: false,
                message: "Invalid Password",
            });
        }
        const token = await getToken(user._id, user.role);
        res.setHeader("Authorization", `Bearer ${token}`);

        res.status(200).json({
            success: true,
            message: "Login Successful",
            token,
            user,
        });
    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message,
        });

    }
}
exports.updateUserCredentials = async (req, res) => {
    try {
        const { email, password } = req.body;
        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "please fill all data",
            });
        }
        const user = await User.create(req.body);

        res.status(201).json({
            success: true,
            message: "User Credentials updated successfully",
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });

    }
}
exports.dashboard = async (req, res) => {

    const user = await User.findById(req.user.id);

    res.json({

        success: true,

        user

    });

};


