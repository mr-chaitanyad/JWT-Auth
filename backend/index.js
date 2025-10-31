require("dotenv").config();
const express = require("express");
const app = express();
const userRoutes = require("./routes/userRoutes")
const authRoutes = require("./routes/authRoutes")
const connectDB = require("./config/db")
const cors = require("cors")

connectDB();

app.use(express.json());
app.use(cors({origin: "http://localhost:3000", methods: ["GET", "POST", "PUT", "DELETE"], credentials: true,}));
  
app.use("/api/user",userRoutes);
app.use("/api/auth",authRoutes);

app.listen(5000,()=>{
    console.log("Server started at 5000")
})

