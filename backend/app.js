const express = require("express");
const path = require("path");
require("dotenv").config();

const app = express();

app.use(express.json());

// Servir archivos del frontend
app.use(express.static(path.join(__dirname, "../frontend")));

// Rutas API
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/products", require("./routes/productRoutes"));
app.use("/api/movements", require("./routes/movementRoutes"));

// Manejo de rutas no existentes
app.use((req, res) => {
    res.status(404).json({ error: "Ruta no encontrada" });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () =>
    console.log(`Servidor en puerto ${PORT}`)
);
