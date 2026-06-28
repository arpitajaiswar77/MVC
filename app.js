const express = require("express");
const { connectDB } = require("./db");
const router = require("./routes/productRoutes");

// new
const methodOverride = require('method-override');
const app = express();

connectDB();                                                                            

app.set("view engine", "ejs");

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"))
app.use("/", router);

app.listen(4000, () => {
  console.log("running...");
});
