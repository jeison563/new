const pool = require("../config/db");

const create = async (data) => {
    const {
        name,
        code,
        description,
        unit,
        category_id,
        supplier_id,
        purchase_price,
        sale_price,
        stock,
        min_stock,
    } = data;

    try {
        // No incluimos active: usa DEFAULT true
        return await pool.query(
            `INSERT INTO products
        (name, code, description, unit, category_id,
         supplier_id, purchase_price, sale_price, stock, min_stock)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10)
       RETURNING *`,
            [
                name,
                code,
                description,
                unit,
                category_id,
                supplier_id,
                purchase_price,
                sale_price,
                stock,
                min_stock,
            ]
        );
    } catch (error) {
        console.error("❌ productModel.create error:", {
            message: error.message,
            code: error.code,
            detail: error.detail,
        });
        if (error.code === "23505") throw new Error("Código de producto ya existe");
        throw new Error("Error creando producto");
    }
};

const getAll = async () => {
    try {
        const result = await pool.query(
            "SELECT * FROM products WHERE active = true ORDER BY name"
        );
        return result.rows;
    } catch (error) {
        console.error("❌ productModel.getAll error:", error.message);
        throw new Error("Error obteniendo productos");
    }
};

const findById = async (id, client = pool) => {
    try {
        const result = await client.query(
            "SELECT * FROM products WHERE id = $1 AND active = true",
            [id]
        );
        return result.rows[0];
    } catch (error) {
        console.error("❌ productModel.findById error:", error.message);
        throw new Error("Error buscando producto");
    }
};

const updateStock = async (id, stock, client = pool) => {
    try {
        return await client.query(
            "UPDATE products SET stock = $1 WHERE id = $2 AND active = true",
            [stock, id]
        );
    } catch (error) {
        console.error("❌ productModel.updateStock error:", error.message);
        throw new Error("Error actualizando stock");
    }
};

const deactivateById = async (id) => {
    try {
        const result = await pool.query(
            "UPDATE products SET active = false WHERE id = $1 AND active = true RETURNING *",
            [id]
        );
        return result.rows[0];
    } catch (error) {
        console.error("❌ productModel.deactivateById error:", error.message);
        throw new Error("Error desactivando producto");
    }
};

// NUEVO: buscar por code aunque esté inactive
const findByCodeAny = async (code) => {
    try {
        const result = await pool.query(
            "SELECT * FROM products WHERE code = $1",
            [code]
        );
        return result.rows[0];
    } catch (error) {
        console.error("❌ productModel.findByCodeAny error:", error.message);
        throw new Error("Error buscando producto por código");
    }
};

// NUEVO: reactivar por code
const reactivateByCode = async (code, dataToUpdate = {}) => {
    const { name, stock } = dataToUpdate;

    try {
        const result = await pool.query(
            `UPDATE products
       SET active = true,
           name = COALESCE($2, name),
           stock = COALESCE($3, stock)
       WHERE code = $1
       RETURNING *`,
            [code, name ?? null, Number.isFinite(stock) ? stock : null]
        );
        return result.rows[0];
    } catch (error) {
        console.error("❌ productModel.reactivateByCode error:", error.message);
        throw new Error("Error reactivando producto");
    }
};

module.exports = {
    create,
    getAll,
    findById,
    updateStock,
    deactivateById,
    findByCodeAny,
    reactivateByCode,
};