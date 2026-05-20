import express from "express"
import cors from "cors"
import cookieParser from "cookie-parser";
import dotenv from "dotenv"

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors({
    origin: "http://localhost:5173",
    credentials: true,
}));
app.use(express.json());

app.get("/", (req, res) => {
    res.send("FitGenAI Server Running 🚀");
});


app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});