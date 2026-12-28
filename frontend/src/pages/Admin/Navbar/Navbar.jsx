import "./Navbar.css"
import {FaUser, FaPlus, FaList, FaFolder, FaMap } from "react-icons/fa"
import {Link} from "react-router-dom"

const navbarMenu = [
  { id: 1, name: "Overview", link: "/admin/details", icon: <FaUser /> },
  { id: 2, name: "Create Post", link: "/admin/create-post", icon: <FaPlus /> },
  { id: 3, name: "All Posts", link: "/admin/all-post", icon: <FaList /> },
  {
    id: 4,
    name: "Create Category",
    link: "/admin/create-category",
    icon: <FaFolder />,
  },
  { id: 5, name: "Orders & Bookings", link: "/admin/all-booking", icon: <FaMap /> },
  { id: 6, name: "Users", link: "/admin/users", icon: <FaUser /> },
  { id: 7, name: "Bug Reports", link: "/admin/bugs", icon: <FaList /> },
];

const Navbar = ()=>{
    return(
        <div className="custom-admin-navbar-box">
            <nav className="custom-admin-navbar">
                {navbarMenu.map((navbar)=>(
                    <Link 
                        key={navbar.id} 
                        to= {navbar.link} 
                        className="custom-admin-navbar-link"
                    >
                        <span className="custom-admin-navbar-icon">{navbar.icon}</span>
                        <span className="custom-admin-navbar-name">{navbar.name}</span>
                    </Link>
                ))}
            </nav>
        </div>
    )
}

export default Navbar;