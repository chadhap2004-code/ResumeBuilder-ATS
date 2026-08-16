const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const dotenv = require("dotenv");

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json())

app.use("/api/auth" , require("./routes/authRoutes"));
app.use("/api/resume" , require("./routes/resumeRoutes"))
app.use("/api/ats" , require("./routes/atsRoutes"));
app.get('/' , (req,res) => {
    res.send("working");
})


const PORT = process.env.PORT || 5000;

mongoose.connect(process.env.MONGO_URI).then(() => {
    console.log("MongoDB connected")
    app.listen(PORT , () => console.log('working'))
})
.catch((err) => console.log(err))