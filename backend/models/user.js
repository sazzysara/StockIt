const mongoose=require("mongoose")

const userSchema=new mongoose.Schema({
name:{
        type:String,
        required:true,
        trim:true,
        minlength:[3,"Name should be minimum 3 char"]
    },
    email:{
        type:String,
        required:true,
        lowercase:true,
        trim:true
    },
    password:{
        type:String,
        required:true
    },
    business:{
        type:String,
        required:true,
    }
})

module.exports=mongoose.model("User",userSchema);