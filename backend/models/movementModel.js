const pool = require("../config/db");

const create = async (product_id, type, quantity, user_id, client = pool) => {
    try {
        return await client.query(
            `INSERT INTO movements (product_id, type, quantity, user_id)
            VALUES ($1,$2,$3,$4)
            RETURNING *`,
            [product_id, type, quantity, user_id]
        );
    } catch (error) {
        console.error("movementModel.create error:", error.message);
        throw new Error("Error registrando movimiento");
    }
};

module.exports = { create };
