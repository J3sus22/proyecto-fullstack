const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController');

// Define la ruta POST para crear un producto
// La URL completa será: http://localhost:8080/api/products
router.post('/', productController.createProduct);

module.exports = router;