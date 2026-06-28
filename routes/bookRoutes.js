const express = require("express");
const {
  displayProducts,
  addProduct,
  addForm,
  deleteProduct,
} = require("../controller/productController");

const router = express.Router();

router.get("/", displayProducts);

router.get("/addProduct", addForm);

router.post("/addProduct", addProduct);

router.delete("/delete/:id", deleteProduct);

module.exports = router;
