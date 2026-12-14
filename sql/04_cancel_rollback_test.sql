-- 과제 4 (5단계) — 취소와 롤백 확인 (한 세션에서 연속 실행)
-- 중간에 오류가 나면 같은 세션에서 ROLLBACK;을 실행해 되돌립니다.
USE oz_cafe_final;

-- 1. 취소 전 — 예상: 22500
SELECT 'before_cancel' AS step, SUM(oi.quantity * oi.unit_price) AS sales
FROM orders o JOIN order_items oi ON oi.order_id = o.id
WHERE o.status = 'PAID';

-- 2. 2번 주문 취소 (아직 COMMIT하지 않음)
START TRANSACTION;
UPDATE orders SET status = 'CANCELLED' WHERE id = 2;

-- 3. 취소 중 — 예상: 7500
SELECT 'during_cancel' AS step, SUM(oi.quantity * oi.unit_price) AS sales
FROM orders o JOIN order_items oi ON oi.order_id = o.id
WHERE o.status = 'PAID';

-- 4. 되돌리기
ROLLBACK;

-- 5. 롤백 후 — 예상: 22500
SELECT 'after_rollback' AS step, SUM(oi.quantity * oi.unit_price) AS sales
FROM orders o JOIN order_items oi ON oi.order_id = o.id
WHERE o.status = 'PAID';
