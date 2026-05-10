import mongoose from "mongoose";

const studentSchema=new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    gender:{
        type:String,
        enum:["Male","Female","male","female","Other"],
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
    annualFees:{
        type:Number,
        required:true
    }
},{timestamps:true});
export default mongoose.model("Student",studentSchema);