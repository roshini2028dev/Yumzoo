const express = require("express");
const app = express();
const mongoose = require("mongoose"); 
const vendorRoutes = require("./routes/vendorRoutes");
const bodyParser = require("body-parser");
const firmRoutes = require("./routes/firmRoutes");
const productRoutes = require("./routes/productroutes");




app.use(bodyParser.json()); 
app.use("/vendor", vendorRoutes);
app.use("/firm", firmRoutes);
app.use("/product", productRoutes);
app.use("/uploads", express.static("uploads"));


const PORT = process.env.PORT || 4000;

const dns = require("dns");
dns.setServers(["8.8.8.8", "1.1.1.1"]);

const dotEnv = require("dotenv");
dotEnv.config();
mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("MongoDB connected Successfully"))
.catch((err) => console.log(err));


app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

app.use("/", (req, res) => {
  res.send("<h1>Welcome to Yumzoo</h1>");
});