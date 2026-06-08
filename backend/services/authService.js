const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const userModel = require("../models/userModel");

const login = async (username, password) => {
    const cleanUsername = String(username || "").trim();
    if (!cleanUsername || !password) throw new Error("Usuario y contraseña requeridos");

    const user = await userModel.findByUsername(cleanUsername);
    if (!user || user.active === false) throw new Error("Usuario no encontrado");

    const valid = await bcrypt.compare(password, user.password);
    if (!valid) throw new Error("Contraseña incorrecta");

    return jwt.sign(
        { id: user.id, username: user.username, role: user.role_id },
        process.env.JWT_SECRET,
        { expiresIn: "15m" }
    );
};

const register = async (username, password) => {
    const cleanUsername = String(username || "").trim();
    if (cleanUsername.length < 3) throw new Error("Usuario inválido (mínimo 3 caracteres)");
    if (typeof password !== "string" || password.length < 6) {
        throw new Error("Contraseña inválida (mínimo 6 caracteres)");
    }

    const existing = await userModel.findByUsername(cleanUsername);
    if (existing) throw new Error("El usuario ya existe");

    const hashed = await bcrypt.hash(password, 10);
    return await userModel.create(cleanUsername, hashed);
};

module.exports = { login, register };