const { ProductModel } = require("../models/ProductModel");
const { CategoryModel } = require("../models/CategoryModel");

const ProductController = {
  async index(req, res) {
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 10;
    const total = await ProductModel.countAll();
    const products = await ProductModel.getPage({ page, limit });
    const totalPages = Math.ceil(total / limit);

    res.render("products/index", {
      title: "Products",
      products,
      page,
      totalPages,
      limit,
    });
  },

  async createForm(req, res) {
    const categories = await CategoryModel.getAll();
    res.render("products/create", { title: "Create Product", categories });
  },

  async create(req, res) {
    try {
      const { ProductName, CategoryId } = req.body;
      await ProductModel.create({ ProductName, CategoryId });
      res.redirect("/products");
    } catch (err) {
      res.status(500).send(`
        <h2 style="color:red;">Server Error: ${err.message}</h2>
        <a href="/products">Go Back</a>
      `);
    }
  },

  async editForm(req, res) {
    const product = await ProductModel.getById(req.params.id);
    const categories = await CategoryModel.getAll();
    res.render("products/edit", { title: "Edit Product", product, categories });
  },

  async update(req, res) {
    try {
      const { id } = req.params;
      const { ProductName, CategoryId } = req.body;
      await ProductModel.update(id, { ProductName, CategoryId });
      res.redirect("/products");
    } catch (err) {
      res.status(500).send(`
        <h2 style="color:red;">Server Error: ${err.message}</h2>
        <a href="/products">Go Back</a>
      `);
    }
  },

  async remove(req, res) {
    try {
      await ProductModel.remove(req.params.id);
      res.redirect("/products");
    } catch (err) {
      res.status(500).send(`
        <h2 style="color:red;">Server Error: ${err.message}</h2>
        <a href="/products">Go Back</a>
      `);
    }
  },
};

module.exports = { ProductController };
