import "./Admin.css";
import {useEffect,useState} from "react";
import {useAuth} from "../../../context/UserContext";
import {Navigate,Outlet,useLocation} from "react-router-dom";
import axios from "axios";
import {CSpinner} from "@coreui/react";
export default function AdminRoute(){
 const [status,setStatus]=useState("checking"); const [auth]=useAuth(); const location=useLocation();
 useEffect(()=>{let alive=true;
  if(!auth?.token){setStatus("denied");return;}
  axios.get(`${import.meta.env.VITE_BASE_URL}/auth/api/admin-auth`,{headers:{Authorization:`Bearer ${auth.token}`},timeout:15000})
   .then(res=>{if(alive)setStatus(res.data?.ok?"ok":"denied")})
   .catch(()=>{if(alive)setStatus("denied")});
  return()=>{alive=false};
 },[auth?.token]);
 if(status==="checking") return <div className="d-flex flex-column justify-content-center align-items-center min-vh-100"><CSpinner/><p className="mt-3">Checking admin access...</p></div>;
 return status==="ok" ? <Outlet/> : <Navigate to="/login" replace state={{from:location.pathname}}/>;
}
