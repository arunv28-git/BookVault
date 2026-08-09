const env=require("dotenv")
const jwt = require("jsonwebtoken")
const authenticatuser = (req,res,next)=>{
    try{
        const token = req.headers.authorization.split(" ")[1];
        const decoded = jwt.verify(token,process.env.JWT_SECRETKEY)
        req.user=decoded;
        next();
    }
    catch(err){
         return res.status(401).json({
            message:"Unauthorized"
        });
    }
}
module.exports = authenticatuser;

