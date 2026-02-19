const pool = require("../config/db");

const findByUsername = async (username) => {
    const result = await pool.query(
        "SELECT * FROM users WHERE username = $1 AND active = true",
        [username]
    );
    return result.rows[0];
};

module.exports = { findByUsername };
