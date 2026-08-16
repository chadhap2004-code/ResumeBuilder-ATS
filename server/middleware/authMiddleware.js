const jwt = require("jsonwebtoken");

const authMiddleware  = (req , res , next) => {
    const authHeader = req.headers.authorization;

    if(!authHeader || authHeader.split(" ")[0] !== "Bearer"){
        return res.status(401).json({message : "No Token provided"});
    }

    const token = authHeader.split(" ")[1];

    try{
        const decoded = jwt.verify(token , process.env.JWT_SECRET);
        req.user = decoded;
        next();
    }catch (error){
            res.status(401).json({message : "Invalid Token"});
    }
};

module.exports = authMiddleware;