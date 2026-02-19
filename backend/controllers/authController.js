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

module.exports = { login };
