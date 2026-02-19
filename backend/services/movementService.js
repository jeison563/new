const productModel = require("../models/productModel");
const movementModel = require("../models/movementModel");

const registerMovement = async (product_id, type, quantity, user_id) => {

    const product = await productModel.findById(product_id);

    let newStock =
        type === "entrada"
            ? product.stock + quantity
            : product.stock - quantity;

    await productModel.updateStock(product_id, newStock);
    await movementModel.create(product_id, type, quantity, user_id);

    return newStock;
};

module.exports = { registerMovement };
