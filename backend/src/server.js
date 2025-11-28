import express from "express"
import notesRouters from "./routes/notesRouters.js"
import { connectDB } from "./config/db.js";
import dotenv from "dotenv";
dotenv.config();
const app = express();
const PORT = process.env.PORT || 5001;
connectDB();
app.use(express.json());
app.use("/api/notes", notesRouters);
app.listen(5001, () => {
  console.log("Server started on port:", PORT);
});






