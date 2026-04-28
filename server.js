const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

const studentRouter = require('./routes/students');
app.use('/students', studentRouter);
// මේක test කරන්න දාන එකක්
app.use((req, res) => {
    console.log("Request URL:", req.originalUrl);
    res.status(404).send("Route not found on server!");
});

// MongoDB Connection
mongoose.connect(process.env.MONGODB_URL)
    .then(() => console.log("MongoDB Connected Successfully! ✅"))
    .catch(err => console.log("MongoDB Connection Error: ❌", err));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server is running on port ${PORT} 🚀`));