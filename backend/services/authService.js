const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const userModel = require("../models/userModel");

const login = async (username, password) => {
    const user = await userModel.findByUsername(username);
    if (!user) throw new Error("Usuario no encontrado");

    const valid = await bcrypt.compare(password, user.password);
    if (!valid) throw new Error("Contraseña incorrecta");

    return jwt.sign(
        { id: user.id, role: user.role_id },
        "SECRET_KEY",
        { expiresIn: "15m" }
    );
};

module.exports = { login };
