-- 과제 2 (3단계) — 샘플 데이터 입력과 외래키 오류 확인
-- 한 번만 실행합니다. 이미 데이터가 있어 중복 오류가 나면 ROLLBACK; 후 기존 데이터를 확인하세요.
-- 맨 아래 외래키 테스트는 일부러 오류를 내므로, 명령줄에서는 mysql --force로 실행합니다.
USE oz_cafe_final;

START TRANSACTION;
INSERT INTO categories (id, name) VALUES (1, '커피'), (2, '디저트');
INSERT INTO menus (id, name, price, category_id) VALUES
  (1, '아메리카노', 4500, 1),
  (2, '카페 라테', 4500, 1),
  (3, '소금빵', 3500, 2),
  (4, '치즈 케이크', 6000, 2);
INSERT INTO orders (id, status, created_at) VALUES
  (1, 'PAID', '2026-12-07 10:30:00'),
  (2, 'PAID', '2026-12-07 12:10:00'),
  (3, 'CANCELLED', '2026-12-07 14:00:00');
INSERT INTO order_items (order_id, menu_id, quantity, unit_price) VALUES
  (1, 1, 1, 4000),
  (1, 3, 1, 3500),
  (2, 2, 2, 4500),
  (2, 4, 1, 6000),
  (3, 1, 2, 4500);
COMMIT;

SELECT * FROM orders ORDER BY id;

-- 외래키 오류 테스트 — menus에 999번이 없으므로 실패해야 함 (ERROR 1452)
INSERT INTO order_items (order_id, menu_id, quantity, unit_price) VALUES (1, 999, 1, 1000);

SELECT COUNT(*) AS matching_rows FROM order_items WHERE menu_id = 999;  -- 예상: 0
