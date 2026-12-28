import axios from "axios";
import Navbar from "../Navbar/Navbar";
import "./AllPosts.css"
import { useState, useEffect } from "react";
import {useNavigate} from "react-router-dom";
import MobileNavBar from "../MobileNavBar/MobileNavBar";
import { toast } from "react-toastify";
import {useAuth} from "../../../context/UserContext";

const AllPosts = ()=>{
    const [postData, setPostData] = useState([]);
    const navigate = useNavigate(); const [auth]=useAuth();
    // console.log("All posts data : ",postData);
    const handleApi = async()=>{
        try{
            const response = await axios.get(
                `${
                    import.meta.env.VITE_BASE_URL}/api/post/get-all-posts
                `
            );
            setPostData(response.data.posts);
        }
        catch(error){
            // console.log(error);
            toast.error("Could not load hotels.");
        }
    }

    useEffect(()=>{ handleApi(); },[])
    const toggleAvailability=async(post)=>{try{await axios.patch(`${import.meta.env.VITE_BASE_URL}/api/payment/update-availability`,{postId:[post._id],isAvailable:!post.isAvailable});toast.success(post.isAvailable?"Hotel marked reserved":"Hotel marked available");handleApi();}catch{toast.error("Could not update availability.")}};
    const deletePost=async(post)=>{if(!window.confirm(`Delete ${post.title}?`))return;try{await axios.delete(`${import.meta.env.VITE_BASE_URL}/api/post/delete-post/${post._id}`,{headers:{Authorization:`Bearer ${auth?.token}`}});toast.success("Hotel deleted");handleApi();}catch{toast.error("Could not delete hotel.")}};

    return(
        <div className="d-flex min-vh-100 w-100">
            <div className="d-none d-md-block">
                <Navbar />
            </div>
            <div 
                className="ms-3" 
                title="SideBar"
            >
                <MobileNavBar />
            </div>
            <div className="d-flex flex-column gap-2 align-items-md-start w-100">
                <h2 className="font-Raleway text-dark mt-2 fw-semibold ms-4">All Posts</h2>
                <div className="d-flex flex-column flex-md-row gap-3 w-100 flex-wrap align-items-center align-items-md-start">
                    {/* <p>Sometext</p> */}
                    {postData.map((post) => (
                        <div 
                            className="single-post-container"
                            key={post?._id}
                            onClick={() => navigate(`/product/${post.slug}`)}
                        >
                            <img 
                                src={post?.images[0]}
                                alt={post?.title}
                                className="post-image"
                            />
                            <p className="text-dark">{post?.title}</p><p>{post?.hotelLocation}</p><p>${post?.price} • {post?.isAvailable?"Available":"Reserved"}</p><div className="d-flex gap-2 flex-wrap" onClick={e=>e.stopPropagation()}><button className="btn btn-sm btn-outline-primary" onClick={()=>toggleAvailability(post)}>{post?.isAvailable?"Mark Reserved":"Mark Available"}</button><button className="btn btn-sm btn-outline-danger" onClick={()=>deletePost(post)}>Delete</button></div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}

export default AllPosts;