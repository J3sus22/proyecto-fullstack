const Product = require('../models/productModel');

exports.createProduct = async (req, res) => {
    try {
        const { nombre, precio, categoria } = req.body;

        // Validación básica
        if (!nombre || !precio) {
            return res.status(400).json({ message: 'El nombre y el precio son obligatorios.' });
        }

        const newProduct = { nombre, precio, categoria };
        const product = await Product.create(newProduct);

        res.status(201).json({ message: 'Producto creado exitosamente', product });
    } catch (error) {
        res.status(500).json({ message: 'Error interno del servidor', error: error.message });
    }
};