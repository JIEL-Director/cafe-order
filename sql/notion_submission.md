## oz_cafe_final 데이터베이스 최종과제

> 로컬 MySQL 8.4에서 oz_cafe_final 데이터베이스를 만들고, 테이블 생성 → 샘플 데이터 입력 → 조회·집계 → 취소와 롤백 순서로 실행했습니다.

## 1. ERD

```mermaid
erDiagram
    categories ||--o{ menus : "분류에 속한 메뉴"
    menus ||--o{ order_items : "주문에 담긴 메뉴"
    orders ||--o{ order_items : "주문 한 건의 줄"

    categories {
        INT id PK
        VARCHAR name "NOT NULL, UNIQUE"
    }
    menus {
        INT id PK
        VARCHAR name "NOT NULL, UNIQUE"
        INT price "NOT NULL, 현재 가격"
        INT category_id FK "NOT NULL"
    }
    orders {
        INT id PK
        VARCHAR status "NOT NULL, DEFAULT PAID"
        DATETIME created_at "NOT NULL"
    }
    order_items {
        INT order_id PK, FK "NOT NULL"
        INT menu_id PK, FK "NOT NULL"
        INT quantity "NOT NULL"
        INT unit_price "NOT NULL, 주문 당시 단가"
    }
```

- categories 1 : N menus — 분류 하나에 메뉴 여러 개
- orders 1 : N order_items — 주문 하나에 담긴 줄 여러 개
- menus 1 : N order_items — 메뉴 하나가 여러 주문에 담김
- order_items는 orders와 menus의 N : M을 잇는 연결 표이고, (order_id, menu_id)가 복합 기본키입니다.

> 📸 [ERD 이미지 캡처 붙여넣기 — captures/00_erd.png]

## 2. 실행한 SQL

### 2-1. 테이블 생성

```sql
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
```

실행 결과:

| Tables_in_oz_cafe_final |
|---|
| categories |
| menus |
| order_items |
| orders |

### 2-2. 샘플 데이터 입력

```sql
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
```

실행 결과:

| id | status | created_at |
|---|---|---|
| 1 | PAID | 2026-12-07 10:30:00 |
| 2 | PAID | 2026-12-07 12:10:00 |
| 3 | CANCELLED | 2026-12-07 14:00:00 |

### 2-3. FK 오류 확인

```sql
-- menus에 999번 메뉴가 없으므로 실패해야 함
INSERT INTO order_items (order_id, menu_id, quantity, unit_price) VALUES (1, 999, 1, 1000);

-- 실패한 줄이 들어가지 않았는지 확인
SELECT COUNT(*) AS matching_rows FROM order_items WHERE menu_id = 999;
```

### 2-4. 조회 쿼리

```sql
-- ① 1번 주문 상세
SELECT m.name, oi.quantity, oi.unit_price, oi.quantity * oi.unit_price AS line_total
FROM order_items oi
JOIN menus m ON m.id = oi.menu_id
WHERE oi.order_id = 1
ORDER BY oi.menu_id;

-- ② 결제 완료(PAID) 주문별 합계
SELECT o.id AS order_id, SUM(oi.quantity * oi.unit_price) AS order_total
FROM orders o
JOIN order_items oi ON oi.order_id = o.id
WHERE o.status = 'PAID'
GROUP BY o.id
ORDER BY o.id;

-- ③ 날짜별 매출(PAID)
SELECT DATE(o.created_at) AS order_date, SUM(oi.quantity * oi.unit_price) AS daily_sales
FROM orders o
JOIN order_items oi ON oi.order_id = o.id
WHERE o.status = 'PAID'
GROUP BY DATE(o.created_at)
ORDER BY order_date;
```

### 2-5. 취소 및 롤백 확인

```sql
-- 1. 취소 전
SELECT 'before_cancel' AS step, SUM(oi.quantity * oi.unit_price) AS sales
FROM orders o JOIN order_items oi ON oi.order_id = o.id
WHERE o.status = 'PAID';

-- 2. 2번 주문 취소 (COMMIT하지 않음)
START TRANSACTION;
UPDATE orders SET status = 'CANCELLED' WHERE id = 2;

-- 3. 취소 중
SELECT 'during_cancel' AS step, SUM(oi.quantity * oi.unit_price) AS sales
FROM orders o JOIN order_items oi ON oi.order_id = o.id
WHERE o.status = 'PAID';

-- 4. 되돌리기
ROLLBACK;

-- 5. 롤백 후
SELECT 'after_rollback' AS step, SUM(oi.quantity * oi.unit_price) AS sales
FROM orders o JOIN order_items oi ON oi.order_id = o.id
WHERE o.status = 'PAID';
```

- 실습 저장소 커밋 링크: 

## 3. 실행 화면

### 3-1. FK 오류

없는 메뉴(menu_id = 999)를 담으려 하자 외래키 제약조건 오류가 났습니다.

```
ERROR 1452 (23000) at line 28: Cannot add or update a child row: a foreign key constraint fails (`oz_cafe_final`.`order_items`, CONSTRAINT `order_items_ibfk_2` FOREIGN KEY (`menu_id`) REFERENCES `menus` (`id`))
```

| matching_rows |
|---|
| 0 |

→ 실패한 줄은 저장되지 않았습니다. ✅

> 📸 [여기에 FK 오류 캡처 이미지 붙여넣기 — captures/01_fk_error.png]

### 3-2. 주문 상세

| name | quantity | unit_price | line_total |
|---|---|---|---|
| 아메리카노 | 1 | 4000 | 4000 |
| 소금빵 | 1 | 3500 | 3500 |

→ 1번 주문: 아메리카노 1개 4,000원, 소금빵 1개 3,500원 ✅

> 📸 [여기에 주문 상세 캡처 이미지 붙여넣기 — captures/02_order_detail.png]

### 3-3. 주문별 합계

| order_id | order_total |
|---|---|
| 1 | 7500 |
| 2 | 15000 |

→ PAID 기준 1번 7,500원, 2번 15,000원. 취소된 3번 주문은 빠졌습니다. ✅

> 📸 [여기에 주문별 합계 캡처 이미지 붙여넣기 — captures/03_order_totals.png]

### 3-4. 날짜별 매출

| order_date | daily_sales |
|---|---|
| 2026-12-07 | 22500 |

→ 2026-12-07 매출 22,500원 ✅

> 📸 [여기에 날짜별 매출 캡처 이미지 붙여넣기 — captures/04_daily_sales.png]

### 3-5. 취소 중·롤백 후 매출

| step | sales |
|---|---|
| before_cancel | 22500 |
| during_cancel | 7500 |
| after_rollback | 22500 |

→ 2번 주문을 취소하자 매출이 7,500원으로 줄었고, ROLLBACK 후 22,500원으로 돌아왔습니다. 롤백 후 다시 조회한 orders에서도 2번 주문은 PAID 그대로였습니다. ✅

> 📸 [여기에 취소 중·롤백 후 매출 캡처 이미지 붙여넣기 — captures/05_cancel_rollback.png]

## 4. 회고

- **현재 가격과 주문 당시 단가가 다른 이유:** 아메리카노의 현재 가격(menus.price)은 4,500원이지만, 1번 주문에는 주문 당시 단가 4,000원이 order_items.unit_price로 저장되어 있습니다. 매출을 menus.price로 계산하면 나중에 메뉴 가격을 바꿨을 때 지난 주문의 금액과 매출까지 함께 바뀌어 버립니다. 그래서 주문하는 순간의 가격을 unit_price에 따로 적어 두고, 주문 합계와 매출은 항상 quantity × unit_price로 계산했습니다.
- **막힌 곳:** SQL을 파일로 한꺼번에 실행했더니, 일부러 오류를 내는 FK 테스트 줄(ERROR 1452)에서 실행이 멈춰서 그 뒤의 matching_rows 확인이 실행되지 않을 수 있었습니다. 또 샘플 데이터 입력은 한 번만 해야 해서, 같은 파일을 다시 실행하면 기본키 중복 오류가 나는 점도 주의해야 했습니다. 컴퓨터에 MySQL이 설치되어 있지 않은 것도 처음에 막힌 부분이었습니다.
- **어떻게 해결했는지:** 데이터를 넣기 전에 네 테이블이 모두 0건인지 먼저 조회한 뒤 트랜잭션으로 한 번만 넣었습니다. FK 테스트가 있는 파일은 오류가 나도 다음 줄을 계속 실행하는 옵션(--force)으로 실행해서, 오류 메시지와 matching_rows = 0을 함께 확인했습니다. 취소 테스트는 한 세션 안에서 START TRANSACTION → UPDATE → 조회 → ROLLBACK 순서로 실행했고, 끝난 뒤 orders를 다시 조회해 2번 주문이 PAID로 돌아온 것을 확인했습니다. MySQL은 Docker로 MySQL 8.4를 띄워서 실행했습니다.
