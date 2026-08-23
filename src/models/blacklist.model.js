const mongoose = require("mongoose")
const authRouter = require("../Routes/auth.routes")


const blacklistTOkenSchema = new mongoose.Schema({
    token:{
        type:String,
        required:[true,"token is required to be added in blacklist"]
    }
},{
    timestamps:true
})

const tokenBlacklistModel = mongoose.model("blacklistTokens",blacklistTOkenSchema)


module.exports = tokenBlacklistModel