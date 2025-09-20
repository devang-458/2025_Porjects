import express from "express";
import cors from "cors";
import todoRoutes from "./DB/routes/record.js";

const PORT = process.env.PORT;
const app = express();

app.use(cors());
app.use(express.json());
app.use("/api/todo", todoRoutes);
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
