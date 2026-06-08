const Product = require("../models/productModel");

exports.createProduct = async (req, res) => {
    try {
        const data = req.body || {};

        const name = String(data.name || "").trim();
        const code = String(data.code || "").trim();
        const stock = Number(data.stock);

        if (!name) return res.status(400).json({ error: "Nombre requerido" });
        if (!code) return res.status(400).json({ error: "Código requerido" });
        if (!Number.isInteger(stock) || stock < 0) {
            return res.status(400).json({ error: "Stock inválido" });
        }

        const payload = {
            name,
            code,
            description: data.description ?? null,
            unit: data.unit ?? null,
            category_id: data.category_id ?? null,
            supplier_id: data.supplier_id ?? null,
            purchase_price: Number(data.purchase_price ?? 0),
            sale_price: Number(data.sale_price ?? 0),
            stock,
            min_stock: Number(data.min_stock ?? 0),
        };

        // Intentar crear
        try {
            const result = await Product.create(payload);
            return res.status(201).json({
                message: "Producto creado",
                product: result.rows[0],
            });
        } catch (err) {
            // Si el código existe, intentamos reactivar si estaba desactivado
            if (err.message === "Código de producto ya existe") {
                const existing = await Product.findByCodeAny(code);

                if (existing && existing.active === false) {
                    const reactivated = await Product.reactivateByCode(code, {
                        name,
                        stock,
                    });

                    return res.status(200).json({
                        message: "Producto reactivado",
                        product: reactivated,
                    });
                }
            }

            // si no era reactivable, devolvemos el error original
            throw err;
        }
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

exports.getProducts = async (req, res) => {
    try {
        const products = await Product.getAll();
        res.json(products);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.getProductById = async (req, res) => {
    try {
        const id = Number(req.params.id);
        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({ error: "id inválido" });
        }

        const product = await Product.findById(id);
        if (!product) return res.status(404).json({ error: "Producto no encontrado" });

        res.json(product);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.deleteProduct = async (req, res) => {
    try {
        const id = Number(req.params.id);
        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({ error: "id inválido" });
        }

        const deactivated = await Product.deactivateById(id);
        if (!deactivated) return res.status(404).json({ error: "Producto no encontrado" });

        res.json({ message: "Producto desactivado", product: deactivated });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};