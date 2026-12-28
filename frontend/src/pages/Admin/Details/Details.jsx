import {useEffect,useState} from "react";
import axios from "axios";
import {Link} from "react-router-dom";
import {toast} from "react-toastify";
import {useAuth} from "../../../context/UserContext";
const money=(n)=>Number(n||0).toLocaleString("en-US",{style:"currency",currency:"USD"});
const Details=()=>{
 const [auth]=useAuth(); const [data,setData]=useState(null); const [loading,setLoading]=useState(true);
 useEffect(()=>{axios.get(`${import.meta.env.VITE_BASE_URL}/api/admin/overview`,{headers:{Authorization:`Bearer ${auth?.token}`}})
  .then(res=>setData(res.data)).catch(()=>toast.error("Could not load admin overview.")).finally(()=>setLoading(false));},[auth?.token]);
 if(loading) return <div className="p-4">Loading admin portal...</div>;
 if(!data) return <div className="p-4">Admin data unavailable. Please login again.</div>;
 const s=data.stats; const cards=[["Users",s.users,"/admin/users"],["Hotels",s.hotels,"/admin/all-post"],["Available",s.availableHotels,"/admin/all-post"],["Reserved",s.reservedHotels,"/admin/all-post"],["Categories",s.categories,"/admin/create-category"],["Bookings",s.bookings,"/admin/all-booking"],["Orders",s.orders,"/admin/all-booking"],["Revenue",money(s.revenue),"/admin/all-booking"],["Bug Reports",s.bugReports,"/admin/bugs"]];
 return <div className="p-3 p-md-4 w-100"><h1 className="fw-bold">Admin Portal</h1><p className="text-muted">Track users, hotels, bookings, orders, revenue and bug reports.</p>
 <div className="row g-3">{cards.map(([label,value,link])=><div className="col-6 col-md-4" key={label}><Link to={link} className="text-decoration-none"><div className="card shadow-sm h-100"><div className="card-body"><div className="text-muted">{label}</div><div className="fs-3 fw-bold text-dark">{value}</div></div></div></Link></div>)}</div>
 <div className="row g-3 mt-2"><div className="col-md-6"><div className="card shadow-sm"><div className="card-body"><h3>Recent Orders</h3>{data.recent.orders.length?data.recent.orders.map(o=><div key={o._id} className="border-bottom py-2"><strong>{o.title}</strong><br/><span className="text-muted">{o.name} • {money(o.price)} • {new Date(o.date).toLocaleDateString()}</span></div>):<p>No orders yet.</p>}</div></div></div>
 <div className="col-md-6"><div className="card shadow-sm"><div className="card-body"><h3>Recent Users</h3>{data.recent.users.map(u=><div key={u._id} className="border-bottom py-2"><strong>{u.name}</strong> <span className="badge bg-secondary">{u.role}</span><br/><span className="text-muted">{u.email}</span></div>)}</div></div></div></div>
 <div className="card shadow-sm mt-3"><div className="card-body"><h3>Recent Bug Reports</h3>{data.recent.bugs.length?data.recent.bugs.map(b=><div key={b._id} className="border-bottom py-2"><strong>{b.name||"Guest"}</strong> <span className="text-muted">{b.email}</span><br/>{b.bug}</div>):<p>No bug reports yet.</p>}</div></div>
 </div>;
};
export default Details;
