const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController');
const {
  addProduct,
  updateProduct,
  searchProduct,
  sortProducts,
  filterProductById
} = require('../controllers/productController');

router.post('/products', productController.addProduct);
router.post('/', addProduct);
router.put('/:id', updateProduct);
router.get('/search', searchProduct);
router.get('/sort', sortProducts);
router.get('/:id', filterProductById);

module.exports = router;
