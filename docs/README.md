# 🏬 Inventory System

Sistema de administración de inventarios desarrollado con:

- Node.js
- Express
- Sequelize
- MySQL
- JWT Authentication
- Frontend en HTML + JavaScript

---

# 🚀 Funcionalidades

✔ Registro de usuarios  
✔ Login con autenticación JWT  
✔ Crear productos  
✔ Listar productos  
✔ Consultar producto por ID  
✔ Registrar movimientos (entrada/salida)  
✔ Actualización automática de stock  
✔ Validación de stock negativo  

---

# 📂 Estructura del Proyecto

inventory-system/
│
├── backend/
├── frontend/
├── database/
└── docs/

---

# 🛠 Instalación

## 1️⃣ Clonar repositorio

git clone <repo-url>

## 2️⃣ Instalar dependencias

cd backend
npm install

## 3️⃣ Configurar base de datos

Editar archivo:

backend/config/db.js

Configurar:
- host
- user
- password
- database

## 4️⃣ Crear base de datos

Ejecutar el archivo:

database/schema.sql

en MySQL.

## 5️⃣ Ejecutar servidor

npm start

Servidor corriendo en:
http://localhost:3000

---

# 🌐 Frontend

Abrir:

frontend/index.html

Desde un servidor local (ej: Live Server en VS Code).

---

# 🔐 Seguridad

- Autenticación con JWT
- Middleware de protección de rutas
- Validación de stock en backend
- Manejo de errores controlado

---

# 📌 Requisitos

- Node.js 18+
- MySQL
- npm

---

# 👨‍💻 Autor

Proyecto educativo de sistema de inventarios.
