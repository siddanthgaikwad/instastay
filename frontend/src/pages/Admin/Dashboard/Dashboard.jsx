import {useEffect,useMemo,useState} from "react";
import axios from "axios";
import {toast} from "react-toastify";
import {useNavigate} from "react-router-dom";
import {useAuth} from "../../../context/UserContext";
import "./Dashboard.css";

const money=(n)=>Number(n||0).toLocaleString("en-US",{style:"currency",currency:"USD"});
const fmt=(d)=>d?new Date(d).toLocaleDateString("en-IN",{day:"numeric",month:"short",year:"numeric"}):"-";
const badge=(s)=>s==="completed"?"bg-success":s==="cancelled"?"bg-danger":s==="paid"?"bg-success":s==="unpaid"?"bg-warning text-dark":"bg-primary";

const Dashboard=()=>{
 const [auth,setAuth]=useAuth(); const navigate=useNavigate();
 const [data,setData]=useState(null); const [users,setUsers]=useState([]); const [bookings,setBookings]=useState([]); const [orders,setOrders]=useState([]); const [bugs,setBugs]=useState([]); const [hotels,setHotels]=useState([]); const [loading,setLoading]=useState(true); const [categoryName,setCategoryName]=useState(""); const [view,setView]=useState("all");
 const headers=useMemo(()=>({headers:{Authorization:`Bearer ${auth?.token}`}}),[auth?.token]);
 const load=async()=>{setLoading(true);try{
   const [o,u,b,ord,bug,h]=await Promise.all([
     axios.get(`${import.meta.env.VITE_BASE_URL}/api/admin/overview`,headers),
     axios.get(`${import.meta.env.VITE_BASE_URL}/api/admin/users`,headers),
     axios.get(`${import.meta.env.VITE_BASE_URL}/api/admin/bookings`,headers),
     axios.get(`${import.meta.env.VITE_BASE_URL}/api/admin/orders`,headers),
     axios.get(`${import.meta.env.VITE_BASE_URL}/api/admin/bugs`,headers),
     axios.get(`${import.meta.env.VITE_BASE_URL}/api/post/get-all-posts`),
   ]);
   setData(o.data);setUsers(u.data.users||[]);setBookings(b.data.bookings||[]);setOrders(ord.data.orders||[]);setBugs(bug.data.bugs||[]);setHotels(h.data.posts||[]);
 }catch{toast.error("Could not load admin data. Please login again.");}finally{setLoading(false);}};
 useEffect(()=>{load();},[auth?.token]);
 const logout=()=>{setAuth({user:null,token:""});localStorage.removeItem("auth");navigate("/login");};
 const toggleAvailability=async(hotel)=>{try{await axios.patch(`${import.meta.env.VITE_BASE_URL}/api/payment/update-availability`,{postId:[hotel._id],isAvailable:!hotel.isAvailable});toast.success(hotel.isAvailable?"Marked reserved":"Marked available");load();}catch{toast.error("Could not update availability.");}};
 const deleteHotel=async(hotel)=>{if(!window.confirm(`Delete ${hotel.title}?`))return;try{await axios.delete(`${import.meta.env.VITE_BASE_URL}/api/post/delete-post/${hotel._id}`,headers);toast.success("Hotel deleted");load();}catch{toast.error("Could not delete hotel.");}};
 const createCategory=async(e)=>{e.preventDefault();if(!categoryName.trim())return;try{await axios.post(`${import.meta.env.VITE_BASE_URL}/api/category/create-category`,{name:categoryName.trim()},headers);setCategoryName("");toast.success("Category added");load();}catch(err){toast.error(err?.response?.data?.message||"Could not add category.");}};
 if(loading)return <div className="container py-5 text-center"><h2>Loading admin portal...</h2></div>;
 if(!data)return <div className="container py-5 text-center"><h2>Admin data unavailable</h2><button className="btn btn-primary" onClick={()=>navigate("/login")}>Login</button></div>;
 const s=data.stats; const upcoming=bookings.filter(b=>b.status==="pending"); const checkedOut=bookings.filter(b=>b.status==="completed"); const cancelled=bookings.filter(b=>b.status==="cancelled");
 const cards=[["Revenue",money(s.revenue),"orders"],["Orders",s.orders,"orders"],["Bookings",s.bookings,"bookings"],["Upcoming Reservations",upcoming.length,"upcoming"],["Checked Out",checkedOut.length,"checkedout"],["Cancelled",cancelled.length,"cancelled"],["Users",s.users,"users"],["Hotels",s.hotels,"hotels"],["Available",s.availableHotels,"available"],["Reserved",s.reservedHotels,"reserved"],["Categories",s.categories,"categories"],["Bug Reports",s.bugReports,"bugs"]]; const show=(...v)=>view==="all"||v.includes(view); const shownHotels=hotels.filter(h=>view==="available"?h.isAvailable:view==="reserved"?!h.isAvailable:true);
 const BookingTable=({title,rows})=> <section className="card shadow-sm mb-4"><div className="card-body"><h3>{title} ({rows.length})</h3>{rows.length?<div className="table-responsive"><table className="table table-sm align-middle"><thead><tr><th>Guest</th><th>Hotel</th><th>Date</th><th>Status</th><th>Payment</th><th>Transaction</th></tr></thead><tbody>{rows.map(b=><tr key={b._id}><td><strong>{b.user?.name||"Guest"}</strong><br/><span className="text-muted">{b.user?.email}</span></td><td>{(b.post||[]).map(p=>p.title).join(", ")}</td><td>{fmt(b.bookingDate)}</td><td><span className={`badge ${badge(b.status)}`}>{b.status==="completed"?"Checked Out":b.status==="pending"?"Reserved":b.status}</span></td><td><span className={`badge ${badge(b.paymentStatus)}`}>{b.paymentStatus}</span></td><td>{b.transactionId||"-"}</td></tr>)}</tbody></table></div>:<p className="text-muted">No records.</p>}</div></section>;
 return <main className="container-fluid py-4 px-3 px-md-5" style={{background:"#f6f7fb",minHeight:"100vh"}}>
  <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4"><div><h1 className="fw-bold mb-1">✈ InstaStay Admin</h1><p className="text-muted mb-0">Everything in one page — {auth?.user?.name} • {auth?.user?.email}</p></div><div className="d-flex gap-2"><button className="btn btn-outline-primary" onClick={load}>Refresh</button><button className="btn btn-outline-secondary" onClick={()=>navigate("/")}>View Site</button><button className="btn btn-dark" onClick={logout}>Sign Out</button></div></div>
  <div className="row g-3 mb-4">{cards.map(([label,value,v])=><div className="col-6 col-md-3 col-xl-2" key={label}><button type="button" aria-label={`View ${label}`} onClick={()=>setView(view===v?"all":v)} className={`card shadow-sm h-100 w-100 text-start ${view===v?"border-primary":""}`} style={{cursor:"pointer"}}><div className="card-body"><div className="text-muted small">{label}</div><div className="fs-3 fw-bold">{value}</div><div className="small text-primary">{view===v?"Showing — click to show all":"Click to view"}</div></div></button></div>)}</div>
  {view!=="all"&&<p><button className="btn btn-sm btn-outline-primary" onClick={()=>setView("all")}>Show all sections</button></p>}
  {show("bookings","upcoming")&&<BookingTable title="Upcoming Reservations" rows={upcoming}/>}
  {show("bookings","checkedout")&&<BookingTable title="Checked Out Bookings" rows={checkedOut}/>}
  {show("bookings","cancelled")&&<BookingTable title="Cancelled Bookings" rows={cancelled}/>}
  {show("orders")&&<section className="card shadow-sm mb-4"><div className="card-body"><h3>Orders & Revenue ({orders.length})</h3><div className="table-responsive"><table className="table table-sm"><thead><tr><th>Customer</th><th>Hotel</th><th>Date</th><th>Amount</th></tr></thead><tbody>{orders.map(o=><tr key={o._id}><td><strong>{o.name}</strong><br/><span className="text-muted">{o.userId?.email}</span></td><td>{o.title}</td><td>{fmt(o.date)}</td><td>{money(o.price)}</td></tr>)}</tbody></table></div></div></section>}
  <div className="row g-4">{show("users")&&<div className="col-lg-6"><section className="card shadow-sm h-100"><div className="card-body"><h3>Users ({users.length})</h3>{users.map(u=><div key={u._id} className="d-flex justify-content-between border-bottom py-2"><div><strong>{u.name}</strong><br/><span className="text-muted">{u.email}</span></div><span className={`badge ${u.role==="admin"?"bg-dark":"bg-secondary"}`}>{u.role}</span></div>)}</div></section></div>}
  {show("categories")&&<div className="col-lg-6"><section className="card shadow-sm h-100"><div className="card-body"><h3>Categories ({data.recent.categories.length})</h3><div className="d-flex flex-wrap gap-2 mb-3">{data.recent.categories.map(c=><span key={c._id} className="badge bg-light text-dark border">{c.name}</span>)}</div><form onSubmit={createCategory} className="d-flex gap-2"><input className="form-control" placeholder="New category name" value={categoryName} onChange={e=>setCategoryName(e.target.value)}/><button type="submit" className="btn btn-primary">Add</button></form><button className="btn btn-outline-primary mt-3" onClick={()=>navigate("/admin/create-post")}>Add Hotel</button></div></section></div>}</div>
  {show("hotels","available","reserved")&&<section className="card shadow-sm my-4"><div className="card-body"><h3>Hotels ({shownHotels.length})</h3><div className="row g-3">{shownHotels.map(h=><div className="col-md-6 col-xl-4" key={h._id}><div className="border rounded p-3 h-100"><img src={h.images?.[0]} alt={h.title} className="img-fluid rounded mb-2" style={{height:150,width:"100%",objectFit:"cover"}}/><strong>{h.title}</strong><div className="text-muted">{h.hotelLocation}</div><div>{money(h.price)} / night • {h.category?.name||"Hotel"} • Guests {h.guest}</div><span className={`badge ${h.isAvailable?"bg-success":"bg-danger"}`}>{h.isAvailable?"Available":"Reserved"}</span><div className="d-flex gap-2 mt-3"><button className="btn btn-sm btn-outline-primary" onClick={()=>toggleAvailability(h)}>{h.isAvailable?"Mark Reserved":"Mark Available"}</button><button className="btn btn-sm btn-outline-secondary" onClick={()=>navigate(`/product/${h.slug}`)}>View</button><button className="btn btn-sm btn-outline-danger" onClick={()=>deleteHotel(h)}>Delete</button></div></div></div>)}</div></div></section>}
  {show("bugs")&&<section className="card shadow-sm mb-4"><div className="card-body"><h3>Bug Reports ({bugs.length})</h3>{bugs.length?bugs.map(b=><div key={b._id} className="border-bottom py-2"><strong>{b.name||"Guest"}</strong> <span className="text-muted">{b.email} • {fmt(b.createdAt)}</span><span className="badge bg-warning text-dark ms-2">{b.status||"open"}</span><div>{b.bug}</div></div>):<p className="text-muted">No bug reports.</p>}</div></section>}
 </main>;
};
export default Dashboard;
