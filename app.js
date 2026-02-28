require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const bookRoutes = require("./routes/bookRoutes");
//PORT 
const PORT = process.env.PORT || 3000;

const app = express();
app.use(express.json());
app.use(express.urlencoded());

const connectDB = async () => {
  await mongoose.connect(process.env.URL);
  console.log("DB Connected");
};
connectDB();

app.use("/api", bookRoutes);

app.listen(3000, () => console.log("Library Server Running"));
