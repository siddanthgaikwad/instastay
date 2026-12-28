import dotenv from 'dotenv';
dotenv.config();
// console.log("Cloudinary ENV:", process.env.CLOUDINARY_CLOUD_NAME);
// console.log("Cloudinary ENV:", process.env.CLOUDINARY_CLOUD_NAME, process.env.CLOUDINARY_API_KEY);


import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import {connectToDb} from "./src/config/db.js";
import fileUpload from "express-fileupload";
import bodyParser from "body-parser";

import "./src/config/Cloudinary.js";


import authRoutes from './src/routes/User.js';
import postRoutes from "./src/routes/Post.js";
import categoryRoutes from "./src/routes/Category.js";
import bugRoutes from "./src/routes/Bug.js";
import paymentRoutes from "./src/routes/Booking.js";
import orderRoutes from "./src/routes/Order.js";
import adminRoutes from "./src/routes/Admin.js";

// Database
connectToDb();

const app = express();
app.use(express.json())
app.use(morgan('dev'))
app.use(cors());
app.use(fileUpload({useTempFiles: true, tempFileDir: '/tmp/', createParentPath: true, limits: {fileSize: 10 * 1024 * 1024}}))



const PORT = process.env.PORT || 3000;

// MiddleWare
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({extended: true}));

app.get("/",(request,response)=>{
    response.json({success: true, message: "Welcome to InstaStay API"});
});

app.get("/health",(request,response)=>{
    response.json({success: true, status: "ok"});
});

// Ensure MongoDB is connected before handling API requests (important on Vercel serverless)
app.use(async (request, response, next) => {
    try {
        await connectToDb();
        next();
    } catch (error) {
        response.status(503).json({success: false, message: "Database connection unavailable"});
    }
});

// Routes
app.use("/auth/api",authRoutes);
app.use("/api/post",postRoutes);
app.use("/api/category",categoryRoutes);
app.use("/api/bugs",bugRoutes);
app.use("/api/payment",paymentRoutes);
app.use("/api/order",orderRoutes);
app.use("/api/admin",adminRoutes);


if (!process.env.VERCEL) {
    app.listen(PORT, ()=>{
        console.log(`Server is running http://localhost:${PORT}`);
    });
}

export default app;