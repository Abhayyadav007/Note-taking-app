import express from "express"
import { getAllNotes, createNotes, updateNotes, deleteNotes, getNoteById } from "../controllers/notesController.js";

const router = express.Router();
router.get("/", getAllNotes);
router.get("/:id", getNoteById);
router.post("/", createNotes);
router.put("/:id", updateNotes);
router.delete("/:id", deleteNotes);
export default router



// mongodb + srv://abhay8105809699_db_user:uVwlSl1ptqisKuNH@cluster0.4lg3wrf.mongodb.net/?appName=Cluster0
