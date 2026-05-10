import mongoose from "mongoose";

const teacherSchema =new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    gender:{
        type:String,
        enum:["Male","Female","Other"],
        required:true
    },
    dob:{
        type:Date,
        required:true
    },
    mobile:{
        type:String,
        required:true
    },
    department:{
        type:String,
        required:true
    },
    address:{
        type:String,
        required:true
    }
},{timestamps:true});
export default mongoose.model("Teacher",teacherSchema);