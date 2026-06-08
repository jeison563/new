const movementService = require("../services/movementService");

const registerMovement = async (req, res) => {
    const { product_id, type, quantity } = req.body;

    // Normalizar/validar inputs para evitar product_id = '' (error 22P02)
    const parsedProductId = Number(product_id);
    const parsedQuantity = Number(quantity);

    if (!Number.isInteger(parsedProductId) || parsedProductId <= 0) {
        return res.status(400).json({ error: "product_id inválido" });
    }

    if (!["entrada", "salida"].includes(type)) {
        return res
            .status(400)
            .json({ error: "type inválido (usa 'entrada' o 'salida')" });
    }

    if (!Number.isFinite(parsedQuantity) || parsedQuantity <= 0) {
        return res.status(400).json({ error: "quantity inválida" });
    }

    try {
        const newStock = await movementService.registerMovement(
            parsedProductId,
            type,
            parsedQuantity,
            req.user.id
        );

        res.json({ message: "Movimiento registrado", newStock });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

module.exports = { registerMovement };
