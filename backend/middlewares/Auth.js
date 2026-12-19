import jwt from "jsonwebtoken"

const checkauth = async(req,res,next)=>{
    const token = req.cookies?.token
try {
    if(!token)return res.status(401).json({success:false,message:"Authentication failed"})
const decoded = jwt.verify(token,process.env.JWT)

    if(!decoded)return res.status(401).json({success:false,message:"Authentication failed"})
req.user=decoded
    next()

} catch {
    return res.status(401).json({success:false,message:"Authentication failed"})
}
}

export default checkauth