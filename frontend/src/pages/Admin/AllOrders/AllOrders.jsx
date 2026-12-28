import {useEffect,useState} from "react";
import axios from "axios";
import MobileNavBar from "../MobileNavBar/MobileNavBar";
import Navbar from "../Navbar/Navbar";
import "./AllOrders.css";
import {useAuth} from "../../../context/UserContext";
import {toast} from "react-toastify";
const AllOrders=()=>{const [auth]=useAuth();const [orders,setOrders]=useState([]);const [bookings,setBookings]=useState([]);const [loading,setLoading]=useState(true);
 useEffect(()=>{const h={headers:{Authorization:`Bearer ${auth?.token}`}};Promise.all([axios.get(`${import.meta.env.VITE_BASE_URL}/api/admin/orders`,h),axios.get(`${import.meta.env.VITE_BASE_URL}/api/admin/bookings`,h)]).then(([o,b])=>{setOrders(o.data.orders||[]);setBookings(b.data.bookings||[])}).catch(()=>toast.error("Could not load orders/bookings.")).finally(()=>setLoading(false));},[auth?.token]);
 return <div className="d-flex"><div className="d-none d-md-block"><Navbar/></div><div className="mt-2 ms-3"><MobileNavBar/></div><div className="p-3 p-md-4 w-100"><h1>Orders & Bookings</h1>{loading?<p>Loading...</p>:<>
 <h3 className="mt-4">Orders ({orders.length})</h3>{orders.length?orders.map(o=><div className="card mb-2" key={o._id}><div className="card-body"><strong>{o.title}</strong><br/>{o.name} • {o.userId?.email||""} • ${o.price} • {new Date(o.date).toLocaleString()}</div></div>):<p>No orders yet.</p>}
 <h3 className="mt-4">Bookings ({bookings.length})</h3>{bookings.length?bookings.map(b=><div className="card mb-2" key={b._id}><div className="card-body"><strong>{(b.post||[]).map(p=>p.title).join(", ")||"Booking"}</strong><br/>{b.user?.name} • {b.user?.email} • {b.status} • {b.paymentStatus} • {new Date(b.bookingDate).toLocaleString()}</div></div>):<p>No bookings yet.</p>}
 </>}</div></div>};
export default AllOrders;
