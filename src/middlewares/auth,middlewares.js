const jwt = require("jsonwebtoken")
const tokenBlacklistModel = require("../models/blacklist.model")

async function authUser(req,res,next){

    const token = req.cookies.token

    if(!token){
        return res.status(401).json({
            message:"Token does not Exists"
        })
    }

    const istokenBlacklisted = await tokenBlacklistModel.findOne({
        token
    })
    if(istokenBlacklisted){
        return res.status(402).json({
            message:"Token is blacklisted"
        })
    }

    try{

    const decoded = jwt.verify(token,process.env.JWT_SECRET)

        req.user=decoded
        next()

    }catch(err){
        return res.status(401).json({
            message:"invalid token oe expired token"
        })
    }

}


module.exports = {authUser}