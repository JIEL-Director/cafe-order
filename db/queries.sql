-- db/queries.sql — 오즈 카페 표를 SQL로 다루기 (DAY44)
-- db/cafe.sql을 실행한 다음, SQL Editor에 붙여 넣고 모두 실행합니다.

USE oz_cafe;

-- ① 읽기 — 분류가 커피인 메뉴의 이름과 값
SELECT name, price FROM menus WHERE category = '커피';

-- ② 넣기 — 8번 메뉴 레몬 마들렌
INSERT INTO menus (id, name, price, category, description) VALUES
  (8, '레몬 마들렌', 3000, '디저트', '레몬 향 버터 마들렌');

-- ③ 고치기 — 8번 메뉴의 값을 3200원으로
UPDATE menus SET price = 3200 WHERE id = 8;
SELECT id, name, price FROM menus WHERE id = 8;

-- ④ 지우기 — 넣어 본 8번 메뉴
DELETE FROM menus WHERE id = 8;
SELECT COUNT(*) FROM menus;

-- ⑤ 잇기 — 1번 주문에 담긴 메뉴의 이름과 값
SELECT m.name, m.price
FROM order_items oi
JOIN menus m ON oi.menu_id = m.id
WHERE oi.order_id = 1;
