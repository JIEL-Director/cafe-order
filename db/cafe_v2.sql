-- db/cafe_v2.sql — 오즈 카페 표를 다시 설계하기 (DAY47)
-- db/cafe.sql의 표 셋은 그대로 두고, 오늘 배운 정규화 · 무결성으로 다시 설계한 표를
-- 새 데이터베이스 oz_cafe_v2에 만듭니다. TiDB Cloud의 SQL Editor에 붙여 넣고,
-- 넣기(INSERT)까지 선택해 실행한 뒤 ① · ② · ③을 한 묶음씩 선택해 실행합니다(처음 한 번).
--   · 분류 이름(커피 · 음료 · 디저트)은 메뉴마다 적지 않고 categories에 한 번만
--   · 같은 메뉴를 두 줄로 적지 않고 수량(quantity)으로 — 주문 하나에 메뉴는 한 줄

CREATE DATABASE oz_cafe_v2;
USE oz_cafe_v2;

-- 분류 — 분류 이름은 이 표에만
CREATE TABLE categories (
  id INT PRIMARY KEY,
  name VARCHAR(10) NOT NULL UNIQUE
);

-- 메뉴 — 분류는 category_id로 가리키고, 이름 · 값 · 분류는 비울 수 없음
CREATE TABLE menus (
  id INT PRIMARY KEY,
  name VARCHAR(50) NOT NULL UNIQUE,
  price INT NOT NULL,
  category_id INT NOT NULL,
  description VARCHAR(100),
  FOREIGN KEY (category_id) REFERENCES categories (id)
);

-- 주문 — total은 담긴 메뉴로 셀 수 있지만 목록에 바로 보이려고 적어 둔 값(비정규화)
CREATE TABLE orders (
  id INT PRIMARY KEY,
  total INT NOT NULL,
  created_at DATETIME NOT NULL
);

-- 주문에 담긴 메뉴 — 주문과 메뉴의 N : M을 잇는 연결 표, 같은 메뉴는 수량으로
CREATE TABLE order_items (
  order_id INT NOT NULL,
  menu_id INT NOT NULL,
  quantity INT NOT NULL,
  PRIMARY KEY (order_id, menu_id),
  FOREIGN KEY (order_id) REFERENCES orders (id) ON DELETE CASCADE,
  FOREIGN KEY (menu_id) REFERENCES menus (id)
);

INSERT INTO categories (id, name) VALUES (1, '커피'), (2, '음료'), (3, '디저트');

INSERT INTO menus (id, name, price, category_id, description) VALUES
  (1, '아메리카노', 4000, 1, '깊고 고소한 기본 커피'),
  (2, '카페 라테', 4500, 1, '우유를 넉넉히 넣은 커피'),
  (3, '바닐라 라테', 5000, 1, '바닐라 시럽을 더한 라테'),
  (4, '자몽 에이드', 5000, 2, '상큼한 자몽과 탄산'),
  (5, '유자차', 4500, 2, '따뜻한 유자차'),
  (6, '소금빵', 3500, 3, '겉은 바삭, 속은 촉촉'),
  (7, '치즈 케이크', 6000, 3, '진한 크림치즈 케이크');

-- 주문 둘 — db/cafe.sql과 같은 주문 · 같은 번호, 2번의 카페 라테 두 잔은 한 줄에 수량 2
INSERT INTO orders (id, total, created_at) VALUES
  (1, 7500, '2026-11-11 10:30:00'),
  (2, 15000, '2026-11-11 12:10:00');

INSERT INTO order_items (order_id, menu_id, quantity) VALUES
  (1, 1, 1), (1, 6, 1),
  (2, 2, 2), (2, 7, 1);

-- ① 메뉴와 분류 이름 — JOIN으로 이어 읽기
SELECT m.name, c.name AS category, m.price
FROM menus m JOIN categories c ON m.category_id = c.id
ORDER BY m.id;

-- ② 적어 둔 total과 담긴 메뉴로 센 합계 비교하기
SELECT o.id, o.total, SUM(m.price * oi.quantity) AS counted
FROM orders o
JOIN order_items oi ON oi.order_id = o.id
JOIN menus m ON oi.menu_id = m.id
GROUP BY o.id
ORDER BY o.id;

-- ③ 2번 주문을 지우면 담긴 메뉴 줄도 함께 지워짐 — 지워 본 뒤 되돌림
START TRANSACTION;
DELETE FROM orders WHERE id = 2;
SELECT COUNT(*) FROM order_items WHERE order_id = 2;
ROLLBACK;
SELECT COUNT(*) FROM order_items WHERE order_id = 2;
