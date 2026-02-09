import mongoose, { Schema, model } from "mongoose";

const userSchema = Schema({
    email:{
        type:String,
        required:[true,'email is required'],
        trim:true,
        unique:[true,'email already exist'],
        lowercase: true,
        match: [/^\S+@\S+\.\S+$/, "Please provide a valid email address"]
    },
    password:{
        type:String,
        required:[true,'Please provide a valid email address'],
        minlength: [6, "Password must be at least 6 characters long"],
        trim:true,
        select: false // prevents password from being returned in queries
    },
    role:{
         type: [String],
        enum:['admin','member','user'],
        default:'user'
    }
},{
    timestamps: true
});

userSchema.index({
    role:1    
});

const User = mongoose.models.User || model("User", userSchema);
export default User