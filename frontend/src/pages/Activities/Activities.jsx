import axios from "axios";
import {useEffect,useState} from "react";
import "./Activities.css";
import {useAuth} from "../../context/UserContext";
import {Link} from "react-router-dom";
import {toast} from "react-toastify";
function Activities(){
 const [auth]=useAuth(); const [activities,setActivities]=useState([]); const [loading,setLoading]=useState(false);
 useEffect(()=>{ if(!auth?.user?.id) return; setLoading(true);
  axios.get(`${import.meta.env.VITE_BASE_URL}/api/order/get-all-orders`,{params:{user_id:auth.user.id}})
   .then(res=>setActivities(res.data?.userActivity||[]))
   .catch(()=>toast.error("Could not load your activities."))
   .finally(()=>setLoading(false));
 },[auth?.user?.id]);
 const formatDate=(iso)=>{const d=new Date(iso); return isNaN(d)?"NA":d.toLocaleDateString("en-IN",{day:"numeric",month:"short",year:"numeric"});};
 return <div className="activities-container"><h1 className="activityVacation-heading">Your Vacations</h1>
 {!auth?.token ? <div className="text-center py-5"><h2>Login to see your vacations</h2><p>Your bookings and orders will appear here after login.</p><Link className="btn btn-primary" to="/login">Login</Link></div>
 : loading ? <p className="text-center py-5">Loading your vacations...</p>
 : activities.length>0 ? <div className="your-orders">{activities.map(item=><div className="single-order" key={item._id}><p className="name">Ordered By: {item.name}</p><p className="item-details">Order: {item.title}</p><p className="item-details">Amount Paid: ${item.price}</p><p className="item-details">Date of Order: {formatDate(item.date)}</p></div>)}</div>
 : <div className="text-center py-5"><h2>No orders found</h2><p>Book a hotel and it will show here.</p><Link className="btn btn-primary" to="/discover">Discover hotels</Link></div>}
 </div>;
}
export default Activities;
