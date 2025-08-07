const express = require('express');
const { CategoryController } = require('../controllers/CategoryController');

const router = express.Router();

router.get('/', CategoryController.index);
router.get('/create', CategoryController.createForm);
router.post('/', CategoryController.create);
router.get('/:id/edit', CategoryController.editForm);
router.post('/:id/update', CategoryController.update);
router.post('/:id/delete', CategoryController.remove);

module.exports = router;

