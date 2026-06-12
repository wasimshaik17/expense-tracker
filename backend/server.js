const express = require("express");

const cors = require("cors");

require("dotenv").config();

const authRoutes = require("./routes/authRoutes");

const expenseRoutes = require("./routes/expenseRoutes");

const app = express();

app.use(cors());

app.use(express.json());

app.get("/", (req, res) => {

  res.send("Expense Tracker Backend Running");

});

app.use("/api/auth", authRoutes);

app.use("/api/expenses", expenseRoutes);

const PORT = process.env.PORT || 5001;

app.listen(PORT, () => {

  console.log(`Server running on port ${PORT}`);

});