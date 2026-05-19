const express = require("express");
const mongoose = require("mongoose");
const dotenv =require("dotenv");
dotenv.config();
const urlRoutes = require("./routes/urlRoutes");
const { redirectUrl } = require("./controllers/urlController");
const app = express();
app.use(express.json());
app.use("/api/url",urlRoutes);
app.get("/:shortCode",redirectUrl);
app.get("/",(req,res)=>{
  res.send("URL Shortener Running");
});

mongoose.connect(process.env.MONGO_URI)
.then(()=>{
  console.log("MongoDB Connected");
})
.catch((err)=>{console.log(err);
});
app.listen(3000,()=>{
  console.log("server started on port 3000");
});