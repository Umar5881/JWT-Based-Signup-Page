const express = require("express");
const mongoose = require("mongoose");
const path = require("path");
const authRoutes = require("./routes/authRoutes");
const verifyToken = require("./middleware/auth");
const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

mongoose.connect("mongodb+srv://umer:Rp7muueC0SJ0BcrE@cluster0.9szvwvi.mongodb.net/userdb?retryWrites=true&w=majority",
  {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  }
)
.then(() => console.log("MongoDB connected"))
.catch(err => console.log("DB connection error:", err));

app.use("/api/auth", authRoutes);

app.listen(5000, () => console.log("Server started"));
