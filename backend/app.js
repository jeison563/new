const express = require("express");
const path = require("path");

const app = express();

app.use(express.json());

// Servir archivos del frontend
app.use(express.static(path.join(__dirname, "../frontend")));

// Rutas API
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/products", require("./routes/productRoutes"));
app.use("/api/movements", require("./routes/movementRoutes"));

app.listen(3000, () =>
    console.log("Servidor en puerto 3000")
);
