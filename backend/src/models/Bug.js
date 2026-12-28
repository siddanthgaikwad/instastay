import mongoose from "mongoose"
const BugSchema = new mongoose.Schema({
    name:{type:String,default:"Guest"},
    email:{type:String,required:true},
    bug:{type:String,required:true},
    status:{type:String,enum:["open","reviewed","resolved"],default:"open"}
},{timestamps:true});
export default mongoose.model("Bug",BugSchema)
