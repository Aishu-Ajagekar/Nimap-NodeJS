const express = require('express');
const { ProductController } = require('../controllers/ProductController');

const router = express.Router();

router.get('/', ProductController.index);
router.get('/create', ProductController.createForm);
router.post('/', ProductController.create);
router.get('/:id/edit', ProductController.editForm);
router.post('/:id/update', ProductController.update);
router.post('/:id/delete', ProductController.remove);

module.exports = router;
