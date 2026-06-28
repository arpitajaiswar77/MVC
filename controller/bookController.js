const productModel = require("../model/productModel");

const displayProducts = async (req, resp) => {
  try {
    const result = await productModel.find();
    resp.render("dashboard", { result });
  } catch (error) {
    console.log(error);
  }
};

const addForm = (req, resp) => {
  resp.render("add");
};

const addProduct = async (req, resp) => {
  try {
    const { pname, pprice, category } = req.body;
    await productModel.create({ pname, pprice, category });
    resp.redirect("/");
  } catch (error) {
    console.log(error);
  }
};

const deleteProduct = async (req, resp) => {
  try {
    await productModel.findByIdAndDelete(req.params.id);
    resp.redirect("/");
  } catch (error) {
    console.log(error);
  }
};

module.exports = { displayProducts, addProduct, addForm, deleteProduct };
