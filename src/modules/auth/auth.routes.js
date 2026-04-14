import { Router } from "express";
import { registerC, loginC } from "./auth.controller.js";

const authRoutes = Router();


authRoutes.post("/register", registerC);
authRoutes.post("/login", loginC);

export default authRoutes