const jwt = require("jsonwebtoken");

exports.getToken = async function (userId, userEmail) {
 
    try {
        const payload = {
            userId,
            userEmail
        }

        const token = jwt.sign(payload, process.env.JWT_SECRET_KEY, { expiresIn: "7d" });
        return token;

    } catch (error) {
        console.log(error.message);

    }
}

exports.userAuth = async (req, res, next)=> {
    try {
        if(!req.headers.authorization){
            return res.status(401).json({
                success: false,
                message: "Authorization header is missing",
            });
        }
        const token = req.headers.authorization.split(" ")[1];
        const jwt = require("jsonwebtoken");

        const decode = await jwt.verify(token, process.env.JWT_SECRET_KEY);
        console.log("Decoded Token:", decode);
        
        req.userId = decode.userId;
        req.userEmail = decode.userEmail;

        next();

        
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Invalid or Expired Token",
        });
        
    }
}
exports.userAuthorize = (...requiredEmails) => {
    return (req, res, next)=> {
        if(!requiredEmails.includes(req.userEmail)){
            return res.status(403).json({
                success: false,
                message: "You dont have permission to access this resource",
            });
        }
        next();
    };
 };

