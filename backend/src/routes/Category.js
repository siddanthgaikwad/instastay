import express from "express";
import { 
    createCategoryController, 
    deleteCategoryController, 
    getAllCategoryController, 
    updateCategoryController,
    singleCategoryController 
} 
from "../controller/Category.js";


import {requireSignIn,isAdmin} from "../middlewares/Auth.js";
const app = express.Router();

app.post('/create-category', requireSignIn, isAdmin, createCategoryController);
app.get("/get-category", getAllCategoryController);
app.put("/update-category/:id", requireSignIn, isAdmin, updateCategoryController);
app.delete("/delete-category/:id",requireSignIn,isAdmin,deleteCategoryController);
app.get("/single-category/:slug",singleCategoryController);


export default app;