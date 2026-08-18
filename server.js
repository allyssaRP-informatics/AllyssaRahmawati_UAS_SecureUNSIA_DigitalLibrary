require('dotenv').config();
const connectDB = require('./config/db');
const express = require("express");
const cors = require("cors");
const helmet = require("helmet");

const app = express();

app.use(cors());
app.use(helmet());

connectDB();

const bookRoutes = require("./Routes/bookRoutes");
const authRoutes = require('./Routes/authRoutes');
const memberRoutes = require("./Routes/memberRoutes");
const loanRoutes = require("./Routes/loanRoutes");
const dashboardRoutes = require("./Routes/dashboardRoutes");

app.use(express.json());

app.use('/api/auth', authRoutes);
app.use("/api/books", bookRoutes);
app.use("/api/members", memberRoutes);
app.use("/api/loans", loanRoutes);
app.use("/api/dashboard", dashboardRoutes);

app.use((err, req, res, next) => {
    console.error(err.stack);

    res.status(500).json({
        success: false,
        message: "Internal Server Error"
    });
});

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});