-- 과제 1 (2단계) — 테이블 생성
CREATE DATABASE IF NOT EXISTS oz_cafe_final;
USE oz_cafe_final;

CREATE TABLE IF NOT EXISTS categories (
  id INT PRIMARY KEY,
  name VARCHAR(30) NOT NULL UNIQUE
);

CREATE TABLE IF NOT EXISTS menus (
  id INT PRIMARY KEY,
  name VARCHAR(50) NOT NULL UNIQUE,
  price INT NOT NULL,
  category_id INT NOT NULL,
  FOREIGN KEY (category_id) REFERENCES categories(id)
);

CREATE TABLE IF NOT EXISTS orders (
  id INT PRIMARY KEY,
  status VARCHAR(10) NOT NULL DEFAULT 'PAID',
  created_at DATETIME NOT NULL
);

CREATE TABLE IF NOT EXISTS order_items (
  order_id INT NOT NULL,
  menu_id INT NOT NULL,
  quantity INT NOT NULL,
  unit_price INT NOT NULL,
  PRIMARY KEY (order_id, menu_id),
  FOREIGN KEY (order_id) REFERENCES orders(id),
  FOREIGN KEY (menu_id) REFERENCES menus(id)
);

SHOW TABLES;
