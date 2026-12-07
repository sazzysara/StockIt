const User=require("../models/user")
const bcrypt=require("bcrypt")
const jwt=require("jsonwebtoken")

const registerUser = async(req, res) =>{
    try{
        const { name, email, password, business} = req.body
        
        const existuser=await User.findOne({email})
        if(existuser){
            return res.status(409).json({
                success :false,
                message:"email already exist,Login your account",
                data: email
            })
        }
    
        const hashed=await bcrypt.hash(password,8)

        const data = new User({
            name,
            email,
            password:hashed,
            business
        })

        await data.save()
        res.status(200).json({
            success: true,
            message: "Data stored successfully",
            data: data
        })

    }catch(error){
        res.status(500).json({
            success: false,
            message: "Registraiton failed",
            data: error
        })
    }
}

const loginUser =async(req,res)=>{
    try{
        const {email,password}=req.body;
        const user = await User.findOne({email})
        if(!user){
            return res.status(400).json({
                success:false,
                message:"User not found"
            })
        }
        const crctpass= await bcrypt.compare(password,user.password)
        if(!crctpass){
            return res.status(400).json({
                success:false,
                message: "Password not matched"
            })
        }
        const token=jwt.sign({
            id:user._id,
            role:"user"
        },
        process.env.JWT_SECRET,{
            expiresIn: "1d"
        }
    )
        return res.status(200).json({
            success:true,
            message:"Login Successfully",
            token:token,
            ldata :{
            name:user.name,
            email:user.email,
            id:user._id,
            password:user.password,
            business:user.business
            }
        })
    }
    catch(error) {
    return res.status(500).json({
        success: false,
        message: "Login failed"
    });

}
}
const getUsers=async(req,res)=>{
    try{
        const users=await User.find().select("-password")
            res.status(200).json({
                success:true,
                message:"data fetched",
                data:users
            })
    }catch(error){
        res.status(500).json({
            success:false,
            message:"Data fetching failed"
        })
    }
}

module.exports = {registerUser, loginUser,getUsers}