const PRODUCT_API = "http://localhost:3000/api/products";
const MOVEMENT_API = "http://localhost:3000/api/movements";
const AUTH_ME = "http://localhost:3000/api/auth/me";

const token = localStorage.getItem("token");

if (!token) window.location.href = "index.html";

function authHeaders(extra = {}) {
    return { ...extra, Authorization: `Bearer ${token}` };
}

function setText(el, text, className = "") {
    if (!el) return;
    el.className = className;
    el.textContent = text;
}

async function loadCurrentUser() {
    const el = document.getElementById("currentUser");
    if (!el) return;

    try {
        const res = await fetch(AUTH_ME, {
            headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        });
        const data = await res.json();

        if (!res.ok) {
            el.textContent = "Sesión inválida";
            return;
        }

        el.textContent = `Usuario: ${data.user.username} (id: ${data.user.id}, rol: ${data.user.role})`;
    } catch {
        el.textContent = "Error cargando usuario";
    }
}

async function fetchProducts() {
    const res = await fetch(PRODUCT_API, { headers: authHeaders() });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.error || "Error obteniendo productos");
    return data;
}

function render(products) {
    const table = document.getElementById("productTable");
    if (table) {
        table.innerHTML = "";
        if (!Array.isArray(products) || products.length === 0) {
            table.innerHTML = `<tr><td colspan="4">No hay productos</td></tr>`;
        } else {
            products.forEach((p) => {
                const tr = document.createElement("tr");
                tr.innerHTML = `
          <td>${p.name}</td>
          <td>${p.code}</td>
          <td>${p.stock}</td>
          <td><button class="btn btn-sm btn-danger" type="button">Eliminar</button></td>
        `;
                tr.querySelector("button").addEventListener("click", () => deleteProduct(p.id, p.name));
                table.appendChild(tr);
            });
        }
    }

    const select = document.getElementById("productSelect");
    const hint = document.getElementById("movementHint");
    const registerBtn = document.getElementById("registerBtn");

    if (select) {
        if (!Array.isArray(products) || products.length === 0) {
            select.innerHTML = `<option value="">-- No hay productos --</option>`;
            if (hint) hint.textContent = "No hay productos activos. Cree un producto primero.";
            if (registerBtn) registerBtn.disabled = true;
        } else {
            select.innerHTML = `<option value="">-- Seleccione un producto --</option>`;
            products.forEach((p) => {
                const opt = document.createElement("option");
                opt.value = String(p.id);
                opt.textContent = `${p.name} (Stock: ${p.stock})`;
                select.appendChild(opt);
            });
            if (hint) hint.textContent = "";
            if (registerBtn) registerBtn.disabled = false;
        }
    }
}

async function refreshUI() {
    try {
        const products = await fetchProducts();
        render(products);
    } catch (e) {
        console.error(e);
        const table = document.getElementById("productTable");
        if (table) table.innerHTML = `<tr><td colspan="4">${e.message}</td></tr>`;
    }
}

async function createProduct(e) {
    e.preventDefault();

    const msg = document.getElementById("productMsg");
    setText(msg, "");

    const name = document.getElementById("pName")?.value?.trim();
    const code = document.getElementById("pCode")?.value?.trim();
    const stock = Number(document.getElementById("pStock")?.value);

    if (!name) return setText(msg, "Nombre requerido", "text-danger");
    if (!code) return setText(msg, "Código requerido", "text-danger");
    if (!Number.isInteger(stock) || stock < 0) return setText(msg, "Stock inválido", "text-danger");

    const payload = {
        name,
        code,
        description: null,
        unit: null,
        category_id: null,
        supplier_id: null,
        purchase_price: 0,
        sale_price: 0,
        stock,
        min_stock: 0,
    };

    try {
        const res = await fetch(PRODUCT_API, {
            method: "POST",
            headers: authHeaders({ "Content-Type": "application/json" }),
            body: JSON.stringify(payload),
        });

        const data = await res.json().catch(() => ({}));

        if (!res.ok) throw new Error(data.error || "Error creando producto");

        setText(msg, "Producto creado correctamente", "text-success");
        document.getElementById("createProductForm").reset();
        document.getElementById("pStock").value = 0;

        await refreshUI();
    } catch (err) {
        console.error(err);
        setText(msg, err.message, "text-danger");
    }
}

async function deleteProduct(id, name) {
    if (!confirm(`¿Desactivar "${name}"?`)) return;

    const res = await fetch(`${PRODUCT_API}/${id}`, {
        method: "DELETE",
        headers: authHeaders(),
    });

    const data = await res.json().catch(() => ({}));
    if (!res.ok) return alert(data.error || "Error desactivando");

    await refreshUI();
}

async function registerMovement() {
    const product_id = Number(document.getElementById("productSelect")?.value);
    const type = document.getElementById("movementType")?.value;
    const quantity = Number(document.getElementById("quantity")?.value);

    if (!Number.isInteger(product_id) || product_id <= 0) return alert("Seleccione un producto válido");
    if (!["entrada", "salida"].includes(type)) return alert("Tipo inválido");
    if (!Number.isFinite(quantity) || quantity <= 0) return alert("Cantidad inválida");

    const res = await fetch(MOVEMENT_API, {
        method: "POST",
        headers: authHeaders({ "Content-Type": "application/json" }),
        body: JSON.stringify({ product_id, type, quantity }),
    });

    const data = await res.json().catch(() => ({}));
    if (!res.ok) return alert(data.error || "Error registrando movimiento");

    alert("Movimiento registrado");
    document.getElementById("quantity").value = "";
    await refreshUI();
}

window.registerMovement = registerMovement;

document.addEventListener("DOMContentLoaded", () => {
    console.log("movements.js cargado OK");

    document.getElementById("createProductForm")?.addEventListener("submit", createProduct);

    loadCurrentUser();
    refreshUI();
});
