import User from "../models/User.js";
import Post from "../models/Post.js";
import Category from "../models/Category.js";
import Booking from "../models/Booking.js";
import Order from "../models/Order.js";
import Bug from "../models/Bug.js";

export const adminOverviewController = async (request, response) => {
  try {
    const [users, posts, categories, bookings, orders, bugs] = await Promise.all([
      User.find().select("-password").sort({_id:-1}).lean(),
      Post.find().populate("category","name slug").sort({_id:-1}).lean(),
      Category.find().sort({name:1}).lean(),
      Booking.find().populate("user","name email").populate("post","title hotelLocation price slug").sort({_id:-1}).lean(),
      Order.find().populate("userId","name email").populate("postId","title hotelLocation price slug").sort({date:-1}).lean(),
      Bug.find().sort({_id:-1}).lean(),
    ]);
    const revenue = orders.reduce((sum,o)=>sum+(Number(o.price)||0),0);
    return response.status(200).json({success:true,
      stats:{users:users.length,admins:users.filter(u=>u.role==="admin").length,hotels:posts.length,availableHotels:posts.filter(p=>p.isAvailable).length,reservedHotels:posts.filter(p=>!p.isAvailable).length,categories:categories.length,bookings:bookings.length,orders:orders.length,bugReports:bugs.length,revenue},
      recent:{users:users.slice(0,10),hotels:posts.slice(0,10),categories,bookings:bookings.slice(0,10),orders:orders.slice(0,10),bugs:bugs.slice(0,10)}});
  } catch(error){ return response.status(500).json({success:false,message:"Could not load admin overview",error:error.message}); }
};
export const adminUsersController = async (request,response)=>{
  try{ const users=await User.find().select("-password").sort({_id:-1}).lean(); return response.json({success:true,users}); }
  catch(error){ return response.status(500).json({success:false,message:"Could not load users",error:error.message}); }
};
export const adminBookingsController = async (request,response)=>{
  try{ const bookings=await Booking.find().populate("user","name email").populate("post","title hotelLocation price slug").sort({_id:-1}).lean(); return response.json({success:true,bookings}); }
  catch(error){ return response.status(500).json({success:false,message:"Could not load bookings",error:error.message}); }
};
export const adminOrdersController = async (request,response)=>{
  try{ const orders=await Order.find().populate("userId","name email").populate("postId","title hotelLocation price slug").sort({date:-1}).lean(); return response.json({success:true,orders}); }
  catch(error){ return response.status(500).json({success:false,message:"Could not load orders",error:error.message}); }
};
export const adminBugsController = async (request,response)=>{
  try{ const bugs=await Bug.find().sort({_id:-1}).lean(); return response.json({success:true,bugs}); }
  catch(error){ return response.status(500).json({success:false,message:"Could not load bug reports",error:error.message}); }
};
