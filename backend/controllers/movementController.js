const movementService = require("../services/movementService");

const registerMovement = async (req, res) => {
    const { product_id, type, quantity } = req.body;

    const newStock = await movementService.registerMovement(
        product_id,
        type,
        quantity,
        req.user.id
    );

    res.json({ message: "Movimiento registrado", newStock });
};

module.exports = { registerMovement };
