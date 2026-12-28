import { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../Navbar/Navbar";
import "./CreateCategory.css";
import MobileNavBar from "../MobileNavBar/MobileNavBar";
import { CSpinner } from "@coreui/react";
import { toast } from "react-toastify";
import {useAuth} from "../../../context/UserContext";

const CreateCategory = () => {
  const [categories, setCategories] = useState([]);
  const [categoryName, setCategoryName] = useState("");
  const [editId, setEditId] = useState(null); const [auth]=useAuth(); const [loading,setLoading]=useState(true);

  const fetchCategories = async () => {
    try {
      const response = await axios.get(
        `${import.meta.env.VITE_BASE_URL}/api/category/get-category`
      );
      // console.log("CreatePost fetch response : ", response.data);
      setCategories(response.data.categories || []);
    } catch (error) {
      toast.error("Could not load categories.");
    }
  };

  useEffect(() => { fetchCategories().finally(()=>setLoading(false)); }, []);

  // Handle Edit
  const handleEdit = (id, name) => {
    setEditId(id);
    setCategoryName(name);
  };

  // Handle deleting a category
  const handleDelete = async (id) => {
    try {
      if(!window.confirm("Delete this category?")) return;
      await axios.delete(`${import.meta.env.VITE_BASE_URL}/api/category/delete-category/${id}`,{headers:{Authorization:`Bearer ${auth?.token}`}}); toast.success("Category deleted");
      fetchCategories(); //Refresh categories after deletion
    } catch (error) {
      // console.error("Error while deleting category : ", error);
      toast.error("Error while deleting the category.");
    }
  };

  // Handle Submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (categoryName.trim() === "") return;

    try {
      if (editId) {
        // Update category
        await axios.put(`${import.meta.env.VITE_BASE_URL}/api/category/update-category/${editId}`,{name:categoryName},{headers:{Authorization:`Bearer ${auth?.token}`}}); toast.success("Category updated");
      } else {
        // Create new category
        await axios.post(`${import.meta.env.VITE_BASE_URL}/api/category/create-category`,{name:categoryName},{headers:{Authorization:`Bearer ${auth?.token}`}}); toast.success("Category created");
      }
      setCategoryName("");
      setEditId(null);
      fetchCategories();
    } catch (error) {
      toast.error(error?.response?.data?.message || "Could not save category.");
    }
  };

  if(loading){
    return(
      <div className="d-flex align-items-center justify-content-center min-vh-100">
        <CSpinner />
      </div>
    )
  }
  return (
    <div className="createCategory-bg-container">
      <div className="d-none d-md-block">
        <Navbar />
      </div>
      <div className="ms-3" title="SideBar">
                    <MobileNavBar />
      </div>
      {/* <div className="d-flex justify-content-center"> */}
      <div className="custom-createCategory-container">
        <h1 className="custom-createCategory-heading">Create Category</h1>
        {/* Form */}
        <form onSubmit={handleSubmit} className="custom-createCategory-form mb-4">
          {/* Category Name */}
          <input
            type="text"
            placeholder="Category Name"
            value={categoryName}
            onChange={(e) => setCategoryName(e.target.value)}
            className="custom-createCategory-formInput"
            required
          />

          {/* Button  */}
          <button type="submit" className="custom-createCategory-formButton">
            {editId ? "Update" : "Submit"}
          </button>
        </form>

        {/* Categories Display */}
        <div className="custom-createCategory-boxContainer">
          <h2 className="custom-createCategory-heading2">Categories</h2>
          <ul className="createCategory-list">
            {categories.map((category) => (
              <li key={category._id} className="createCategory-list-item">
                <span className="flex-grow-1">{category.name}</span>
                <div className="d-flex gap-2">
                  {/* Edit btn */}
                  <button
                    onClick={() => handleEdit(category._id, category.name)}
                    className="createCategory-custom-yellow-btn"
                  >
                    Edit
                  </button>

                  {/* Delete btn */}
                  <button
                    onClick={() => handleDelete(category._id)}
                    className="createCategory-custom-red-btn"
                  >
                    Delete
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
      {/* </div> */}
    </div>
  );
};

export default CreateCategory;
