const API = "http://localhost:3000/api/products";
const token = localStorage.getItem("token");

if (!token) {
    window.location.href = "index.html";
}

async function loadProducts() {
    const response = await fetch(API, {
        headers: { Authorization: `Bearer ${token}` }
    });

    const products = await response.json();

    if (!response.ok) {
        alert(products?.error || "Error cargando productos");
        return;
    }

    const table = document.getElementById("productTable");
    table.innerHTML = "";

    products.forEach((p) => {
        const lowStock = p.stock <= p.min_stock ? "text-danger fw-bold" : "";

        table.innerHTML += `
        <tr class="${lowStock}">
        <td>${p.name}</td>
        <td>${p.code}</td>
        <td>${p.stock}</td>
        <td>$${p.sale_price}</td>
        </tr>
    `;
    });
}

function searchProduct() {
    const filter = document.getElementById("search").value.toLowerCase();
    const rows = document.querySelectorAll("#productTable tr");

    rows.forEach((row) => {
        row.style.display = row.innerText.toLowerCase().includes(filter) ? "" : "none";
    });
}

loadProducts();
