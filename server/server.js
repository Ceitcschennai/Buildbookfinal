require("dotenv").config();

const express = require("express");
const cors = require("cors");

const connectDB = require("./config/db");

const app = express();

// connect MongoDB
connectDB();

app.use(
  cors({
    origin: [
      "https://buildbookfinal-br2r.vercel.app", // ✅ your frontend
      "http://localhost:3000"
    ],
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true
  })
);
// middleware

app.use(express.json());

/* ROUTES */

// contact form
app.use("/api", require("./routes/contactRoutes"));

// auth routes (REGISTER / LOGIN)
app.use("/api/auth", require("./routes/authRoutes"));

app.get("/", (req, res) => {
  res.send("API Running...");
});

const PORT = process.env.PORT || 5001;

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});