const MOVEMENT_API = "http://localhost:3000/api/movements";
const PRODUCT_API = "http://localhost:3000/api/products";
const token = localStorage.getItem("token");

/* ========================================
VALIDACIÓN DE SESIÓN
======================================== */

if (!token) {
    window.location.href = "index.html";
}

/* ========================================
CARGAR PRODUCTOS EN SELECT
======================================== */

async function loadProductsSelect() {
    try {
        const response = await fetch(PRODUCT_API, {
            headers: { Authorization: `Bearer ${token}` }
        });

        if (!response.ok) throw new Error();

        const products = await response.json();
        const select = document.getElementById("productSelect");

        if (!select) return;

        select.innerHTML = "";

        products.forEach(product => {
            const option = document.createElement("option");
            option.value = product.id;
            option.textContent = `${product.name} (Stock: ${product.stock})`;
            select.appendChild(option);
        });

    } catch (error) {
        alert("Error cargando productos");
    }
}

/* ========================================
CARGAR PRODUCTOS EN TABLA
======================================== */

async function loadProductsTable() {
    try {
        const response = await fetch(PRODUCT_API, {
            headers: { Authorization: `Bearer ${token}` }
        });

        if (!response.ok) throw new Error();

        const products = await response.json();
        const table = document.getElementById("productTable");

        if (!table) return;

        table.innerHTML = "";

        products.forEach(product => {
            const row = document.createElement("tr");

            const nameCell = document.createElement("td");
            nameCell.textContent = product.name;

            const codeCell = document.createElement("td");
            codeCell.textContent = product.code;

            const stockCell = document.createElement("td");
            stockCell.textContent = product.stock;

            row.appendChild(nameCell);
            row.appendChild(codeCell);
            row.appendChild(stockCell);

            table.appendChild(row);
        });

    } catch (error) {
        alert("Error cargando tabla de productos");
    }
}

/* ========================================
REGISTRAR MOVIMIENTO
======================================== */

async function registerMovement() {
    const productSelect = document.getElementById("productSelect");
    const movementType = document.getElementById("movementType");
    const quantityInput = document.getElementById("quantity");

    const product_id = productSelect.value;
    const type = movementType.value;
    const quantity = parseInt(quantityInput.value);

    if (!quantity || quantity <= 0) {
        alert("Ingrese una cantidad válida");
        return;
    }

    try {
        // Obtener producto actual para validar stock
        const productResponse = await fetch(`${PRODUCT_API}/${product_id}`, {
            headers: { Authorization: `Bearer ${token}` }
        });

        const product = await productResponse.json();

        if (type === "salida" && quantity > product.stock) {
            alert("No hay suficiente stock para esta salida");
            return;
        }

        const response = await fetch(MOVEMENT_API, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`
            },
            body: JSON.stringify({
                product_id,
                type,
                quantity
            })
        });

        const data = await response.json();

        if (response.ok) {
            alert(`Movimiento registrado correctamente`);
            quantityInput.value = "";

            // Actualizar vista
            loadProductsSelect();
            loadProductsTable();
        } else {
            alert(data.error || "Error registrando movimiento");
        }

    } catch (error) {
        alert("Error registrando movimiento");
    }
}

/* ========================================
INICIALIZACIÓN AUTOMÁTICA
======================================== */

document.addEventListener("DOMContentLoaded", () => {
    loadProductsSelect();
    loadProductsTable();
});
