const pool = require("../config/db");
const productModel = require("../models/productModel");
const movementModel = require("../models/movementModel");

const registerMovement = async (product_id, type, quantity, user_id) => {
    const client = await pool.connect();
    try {
        await client.query("BEGIN");

        const product = await productModel.findById(product_id, client);
        if (!product) throw new Error("Producto no encontrado");

        const currentStock = Number(product.stock);
        const qty = Number(quantity);

        const newStock = type === "entrada" ? currentStock + qty : currentStock - qty;
        if (newStock < 0) throw new Error("Stock insuficiente");

        await productModel.updateStock(product_id, newStock, client);
        await movementModel.create(product_id, type, qty, user_id, client);

        await client.query("COMMIT");
        return newStock;
    } catch (error) {
        await client.query("ROLLBACK");
        throw error;
    } finally {
        client.release();
    }
};

module.exports = { registerMovement };
