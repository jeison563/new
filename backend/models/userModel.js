const pool = require("../config/db");

const findByUsername = async (username) => {
    try {
        const result = await pool.query(
            "SELECT * FROM users WHERE username = $1",
            [username]
        );
        return result.rows[0];
    } catch (error) {
        console.error("userModel.findByUsername error:", error.message);
        throw new Error("Error buscando usuario");
    }
};

const create = async (username, hashedPassword) => {
    try {
        const result = await pool.query(
            `INSERT INTO users (username, password, role_id, active)
       VALUES (
         $1,
         $2,
         (SELECT id FROM roles WHERE name = 'user'),
         true
       )
       RETURNING id, username, role_id, active`,
            [username, hashedPassword]
        );

        if (!result.rows[0]) throw new Error("No se pudo crear el usuario");

        if (result.rows[0].role_id == null) {
            throw new Error("No existe el rol 'user' en la tabla roles");
        }

        return result.rows[0];
    } catch (error) {
        console.error("userModel.create error:", error.message);
        if (error.code === "23505") throw new Error("El usuario ya existe");
        if (error.message.includes("rol 'user'")) throw error;
        throw new Error("Error creando usuario");
    }
};

module.exports = { findByUsername, create };