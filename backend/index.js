import dotenv from 'dotenv';
dotenv.config();
import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import {connectToDb} from "./src/config/db.js";
import fileUpload from "express-fileupload";

import "./src/config/Cloudinary.js";


import authRoutes from './src/routes/User.js';
import postRoutes from "./src/routes/Post.js";
import categoryRoutes from "./src/routes/Category.js";
import bugRoutes from "./src/routes/Bug.js";
import paymentRoutes from "./src/routes/Booking.js";
import orderRoutes from "./src/routes/Order.js";
import adminRoutes from "./src/routes/Admin.js";

// Database (API middleware below also awaits this; log instead of crashing
// the process with an unhandled rejection if MongoDB is unreachable)
connectToDb().catch((error) => console.error("Initial MongoDB connection failed:", error.message));

const app = express();
app.use(express.json())
app.use(morgan('dev'))
// FRONTEND_URL may be a comma-separated allowlist for extra origins.
const allowedOrigins = [...(process.env.FRONTEND_URL || "").split(",").map((s) => s.trim()),
    "https://stayinsta.vercel.app", "http://localhost:5173", "http://localhost:3000"].filter(Boolean);
app.use(cors({ origin: (origin, cb) => cb(null, !origin || allowedOrigins.includes(origin)) }));
app.use(fileUpload({useTempFiles: true, tempFileDir: '/tmp/', createParentPath: true, limits: {fileSize: 10 * 1024 * 1024}}))



const PORT = process.env.PORT || 3000;

// MiddleWare
app.use(express.urlencoded({extended: true}));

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

// 404 + error handling (JSON, no stack traces to clients)
app.use((request, response) => {
    response.status(404).json({success: false, message: "Route not found"});
});
// eslint-disable-next-line no-unused-vars
app.use((error, request, response, next) => {
    console.error(error);
    response.status(error.status || 500).json({success: false, message: "Internal Server Error"});
});


if (!process.env.VERCEL) {
    app.listen(PORT, ()=>{
        console.log(`Server is running http://localhost:${PORT}`);
    });
}

export default app;