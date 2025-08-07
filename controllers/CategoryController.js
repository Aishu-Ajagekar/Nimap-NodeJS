const { CategoryModel } = require("../models/CategoryModel");

const CategoryController = {
  async index(req, res) {
    const categories = await CategoryModel.getAll();
    res.render("categories/index", { title: "Categories", categories });
  },

  createForm(req, res) {
    res.render("categories/create", { title: "Create Category" });
  },

  async create(req, res) {
    try {
      const { CategoryName } = req.body;
      await CategoryModel.create({ CategoryName });
      res.redirect("/categories");
    } catch (error) {
      res.status(500).send(`
        <h2 style="color:red;">Server Error: ${err.message}</h2>
        <a href="/categories">Go Back</a>
      `);
    }
  },

  async editForm(req, res) {
    const { id } = req.params;
    const category = await CategoryModel.getById(id);
    res.render("categories/edit", { title: "Edit Category", category });
  },

  async update(req, res) {
    try {
      const { id } = req.params;
      const { CategoryName } = req.body;
      await CategoryModel.update(id, { CategoryName });
      res.redirect("/categories");
    } catch (error) {
      res.status(500).send(`
        <h2 style="color:red;">Server Error: ${err.message}</h2>
        <a href="/categories">Go Back</a>
      `);
    }
  },

  async remove(req, res) {
    try {
      const { id } = req.params;
      await CategoryModel.remove(id);
      res.redirect("/categories");
    } catch (err) {
      if (err.code === "ER_ROW_IS_REFERENCED_2") {
        res.status(400).send(`
        <h2 style="color:red;">Cannot delete category: It is being used by one or more products.</h2>
        <a href="/categories">Go Back</a>
      `);
      } else {
        res.status(500).send(`
        <h2 style="color:red;">Server Error: ${err.message}</h2>
        <a href="/categories">Go Back</a>
      `);
      }
    }
  },
};

module.exports = { CategoryController };
