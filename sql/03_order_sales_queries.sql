-- 과제 3 (4단계) — 주문 조회와 매출 집계
USE oz_cafe_final;

-- ① 1번 주문 상세 — 예상: 아메리카노 1 × 4000, 소금빵 1 × 3500
SELECT m.name, oi.quantity, oi.unit_price, oi.quantity * oi.unit_price AS line_total
FROM order_items oi
JOIN menus m ON m.id = oi.menu_id
WHERE oi.order_id = 1
ORDER BY oi.menu_id;

-- ② 주문별 합계 (PAID만) — 예상: 1번 7500, 2번 15000
SELECT o.id AS order_id, SUM(oi.quantity * oi.unit_price) AS order_total
FROM orders o
JOIN order_items oi ON oi.order_id = o.id
WHERE o.status = 'PAID'
GROUP BY o.id
ORDER BY o.id;

-- ③ 주문일별 매출 (PAID만) — 예상: 2026-12-07, 22500
SELECT DATE(o.created_at) AS order_date, SUM(oi.quantity * oi.unit_price) AS daily_sales
FROM orders o
JOIN order_items oi ON oi.order_id = o.id
WHERE o.status = 'PAID'
GROUP BY DATE(o.created_at)
ORDER BY order_date;
