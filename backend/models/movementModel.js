const pool = require("../config/db");

const create = async (product_id, type, quantity, user_id) => {
    return pool.query(
        `INSERT INTO movements
        (product_id, type, quantity, user_id)
        VALUES ($1,$2,$3,$4)`,
        [product_id, type, quantity, user_id]
    );
};

module.exports = { create };
