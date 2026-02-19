const pool = require("../config/db");

const create = async (data) => {
    const { name, code, description, unit,
        category_id, supplier_id,
        purchase_price, sale_price,
        stock, min_stock } = data;

    return pool.query(
        `INSERT INTO products
        (name, code, description, unit, category_id,
        supplier_id, purchase_price, sale_price, stock, min_stock)
        VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10)`,
        [name, code, description, unit,
            category_id, supplier_id,
            purchase_price, sale_price,
            stock, min_stock]
    );
};

const getAll = async () => {
    return pool.query("SELECT * FROM products ORDER BY name");
};

const updateStock = async (id, stock) => {
    return pool.query(
        "UPDATE products SET stock = $1 WHERE id = $2",
        [stock, id]
    );
};

const findById = async (id) => {
    const result = await pool.query(
        "SELECT * FROM products WHERE id = $1",
        [id]
    );
    return result.rows[0];
};

module.exports = { create, getAll, updateStock, findById };
