const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const userSchema = new mongoose.Schema({
    fullName:{
        type: String,
        minlength: [2, "Fullname should contain min 2 Charatcers"],
        maxlength: [50, "FUllname shouldn't exceed 50 characters"],
        required:[true, "Fullname is missing"]
    },
    email:{
        type:String,
        required: [true,"Email is missing"],
        unique:[true, "Email already exists"],
    },
    password:{
        type:String,
        required: [true,"Password"],
        minlength:[8, "Minimum 8 characters required"],
    },
    role:{
    type:String,
    enum:["user","admin"],
    default:"user"
}

});

userSchema.pre("save", async function(){
    if(this.isModified("password")){
        this.password = await bcrypt.hash(this.password, 9);
    }
});

userSchema.methods.comparePassword = async function(password){
    return await bcrypt.compare(password, this.password);
}



const User = mongoose.model("User", userSchema);

module.exports = User;