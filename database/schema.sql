CREATE DATABASE inventory_db;

\ c inventory_db;

CREATE TABLE roles (
    id SERIAL PRIMARY KEY,
    name VARCHAR(30) UNIQUE
);

CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    username VARCHAR(50) UNIQUE,
    password VARCHAR(255),
    role_id INT REFERENCES roles(id),
    active BOOLEAN DEFAULT true
);

CREATE TABLE products (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100),
    code VARCHAR(50) UNIQUE,
    description TEXT,
    unit VARCHAR(20),
    category_id INT,
    supplier_id INT,
    purchase_price DECIMAL,
    sale_price DECIMAL,
    stock INT DEFAULT 0,
    min_stock INT DEFAULT 0
);

CREATE TABLE movements (
    id SERIAL PRIMARY KEY,
    product_id INT REFERENCES products(id),
    type VARCHAR(20),
    quantity INT,
    user_id INT REFERENCES users(id),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);