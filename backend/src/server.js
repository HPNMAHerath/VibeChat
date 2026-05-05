import express from 'express';
import "dotenv/config";
import cookieParser from "cookie-parser";
import authRouter from './routes/authRoutes.js';
import { connectDB } from './config/db.js';
import userRouter from './routes/userRoutes.js';
import chatRouter from './routes/chatRoutes.js';

const app = express(); // Initialize an express app
const PORT = process.env.PORT || 3000; // Define the port

await connectDB(); // Establish a Connection to the database

//Middleware Setup
app.use(express.json()); //Parse JSON request bodies
app.use(cookieParser()); // Cookie parser middlware to parse http cookies

//Define API routes
app.use('/api/auth', authRouter); //Use auth routes
app.use('/api/user', userRouter); //Use user routes
app.use('/api/chat', chatRouter); //Use chat routes

//start the server
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});

