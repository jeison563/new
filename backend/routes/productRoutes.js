const express = require("express");
const router = express.Router();

const controller = require("../controllers/productController");
const auth = require("../middleware/authMiddleware");

// Crear producto
router.post("/", auth, controller.createProduct);

// Obtener todos los productos
router.get("/", auth, controller.getProducts);

// Obtener producto por ID (NUEVA RUTA)
router.get("/:id", auth, controller.getProductById);

module.exports = router;
