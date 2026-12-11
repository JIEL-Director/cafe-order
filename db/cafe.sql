-- db/cafe.sql — 오즈 카페의 메뉴와 주문을 MySQL 표 셋에 담기 (DAY43)
-- DAY 34~42에는 주문 하나를 Firestore 문서 하나로 저장했습니다 :
--   { items: ["아메리카노", "소금빵"], total: 7500, createdAt: … }
-- 오늘은 이 주문을 표 셋(menus · orders · order_items)으로 나눕니다.
-- DAY 44에 TiDB Cloud SQL Editor에 붙여 넣고 모두 실행해 확인합니다.

CREATE DATABASE oz_cafe;
USE oz_cafe;

-- 메뉴 — public/menus.json의 일곱 가지(interface MenuItem)
CREATE TABLE menus (
  id INT PRIMARY KEY,                -- 기본키 : 메뉴마다 다른 번호
  name VARCHAR(50) NOT NULL UNIQUE,  -- 메뉴 이름은 겹치면 안 됨
  price INT NOT NULL,
  category VARCHAR(10) NOT NULL,     -- 커피 · 음료 · 디저트
  description VARCHAR(100)           -- 비워도 됨(desc?)
);

-- 주문 — 「주문하기」 한 번이 한 줄
CREATE TABLE orders (
  id INT PRIMARY KEY,                -- 기본키 : 주문마다 다른 번호
  total INT NOT NULL,                -- 합계
  created_at DATETIME NOT NULL       -- 주문한 때
);

-- 주문에 담긴 메뉴 — 한 줄이 「어느 주문의 어느 메뉴」
CREATE TABLE order_items (
  id INT PRIMARY KEY,                -- 기본키 : 담긴 줄마다 다른 번호
  order_id INT NOT NULL,             -- 외래키 : orders의 id
  menu_id INT NOT NULL,              -- 외래키 : menus의 id
  FOREIGN KEY (order_id) REFERENCES orders (id),
  FOREIGN KEY (menu_id) REFERENCES menus (id)
);

INSERT INTO menus (id, name, price, category, description) VALUES
  (1, '아메리카노', 4000, '커피', '깊고 고소한 기본 커피'),
  (2, '카페 라테', 4500, '커피', '우유를 넉넉히 넣은 커피'),
  (3, '바닐라 라테', 5000, '커피', '바닐라 시럽을 더한 라테'),
  (4, '자몽 에이드', 5000, '음료', '상큼한 자몽과 탄산'),
  (5, '유자차', 4500, '음료', '따뜻한 유자차'),
  (6, '소금빵', 3500, '디저트', '겉은 바삭, 속은 촉촉'),
  (7, '치즈 케이크', 6000, '디저트', '진한 크림치즈 케이크');

-- 주문 둘 — 1번 아메리카노 + 소금빵, 2번 카페 라테 둘 + 치즈 케이크
INSERT INTO orders (id, total, created_at) VALUES
  (1, 7500, '2026-11-11 10:30:00'),
  (2, 15000, '2026-11-11 12:10:00');

INSERT INTO order_items (id, order_id, menu_id) VALUES
  (1, 1, 1), (2, 1, 6),
  (3, 2, 2), (4, 2, 2), (5, 2, 7);
