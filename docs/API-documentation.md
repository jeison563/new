# 📘 Inventory System - API Documentation

Base URL:
http://localhost:3000/api

Todas las rutas protegidas requieren token JWT:

Authorization: Bearer <token>

---

# 🔐 AUTH

## 🟢 Register User
POST /auth/register

Body:
{
  "name": "Admin",
  "email": "admin@email.com",
  "password": "123456"
}

Response:
201 Created


## 🟢 Login
POST /auth/login

Body:
{
  "email": "admin@email.com",
  "password": "123456"
}

Response:
{
  "token": "JWT_TOKEN"
}

---

# 📦 PRODUCTS

## 🟢 Crear producto
POST /products

Headers:
Authorization: Bearer <token>

Body:
{
  "name": "Laptop",
  "code": "LP100",
  "description": "Laptop Dell",
  "purchase_price": 800,
  "sale_price": 1000,
  "stock": 10
}

Response:
201 Created


## 🟢 Obtener todos los productos
GET /products

Headers:
Authorization: Bearer <token>

Response:
[
  {
    "id": 1,
    "name": "Laptop",
    "code": "LP100",
    "stock": 10
  }
]


## 🟢 Obtener producto por ID
GET /products/:id

Headers:
Authorization: Bearer <token>

Response:
{
  "id": 1,
  "name": "Laptop",
  "code": "LP100",
  "stock": 10
}

---

# 🔄 MOVEMENTS

## 🟢 Registrar movimiento
POST /movements

Headers:
Authorization: Bearer <token>

Body:
{
  "product_id": 1,
  "type": "entrada",   // entrada | salida
  "quantity": 5
}

Response:
{
  "message": "Movimiento registrado",
  "newStock": 15
}

---

# ⚠️ Posibles errores

401 Unauthorized → Token inválido  
404 Not Found → Recurso no existe  
500 Internal Server Error → Error del servidor  

---

# 📌 Notas

- El stock nunca puede ser negativo.
- Las salidas validan que haya stock suficiente.
- Todas las rutas (excepto login/register) requieren autenticación.
