const mysql = require('mysql2/promise');

// Configura los detalles de tu conexión a MySQL
const pool = mysql.createPool({
    host: 'localhost',
    user: 'root',      
    password: 'jesus',
    database: 'tienda_db',
    port: 3306
});

const ProductModel = {};

ProductModel.create = async (newProduct) => {
    // Inserta el nuevo producto en la tabla 'productos'
    const [result] = await pool.query('INSERT INTO productos SET ?', [newProduct]);
    // Devuelve el nuevo producto con su ID generado
    return { id: result.insertId, ...newProduct };
};

module.exports = ProductModel;