import express from "express";
import { adminLogin, loginuser, logoutUser, registerUser } from "../controllers/authController.js";

const authRoutes=express.Router();

authRoutes.post("/register",registerUser)
authRoutes.post("/login",loginuser)
authRoutes.post("/admin/login",adminLogin)
authRoutes.post("/logout",logoutUser)


export default authRoutes