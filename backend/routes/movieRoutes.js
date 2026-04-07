import express from "express";
import { searchMovie } from "../controllers/movieController.js";

const router = express.Router();

router.post("/search", searchMovie);

export default router;
