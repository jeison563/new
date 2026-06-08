const authService = require("../services/authService");

const login = async (req, res) => {
    try {
        const { username, password } = req.body;
        const token = await authService.login(username, password);
        res.json({ token });
    } catch (err) {
        res.status(401).json({ error: err.message });
    }
};

const register = async (req, res) => {
    try {
        const { username, password } = req.body;
        const user = await authService.register(username, password);
        res.status(201).json({ message: "Usuario registrado", user });
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
};

const me = async (req, res) => {
    res.json({ user: req.user });
};

module.exports = { login, register, me };