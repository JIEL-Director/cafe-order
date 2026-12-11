# 오즈 카페 데이터 모델 (DAY43)

DAY 34~42에는 주문 하나를 Firestore 문서 하나로 저장했습니다.
오늘은 메뉴와 주문을 관계형 데이터베이스의 테이블 세 개로 나눠 그립니다.
같은 설계를 SQL로 옮긴 파일이 db/cafe.sql이고, DAY 44에 TiDB Cloud에서 실행합니다.

## 1. 테이블

| 테이블 | 담는 것 | 행 하나 | 기본키 |
|---|---|---|---|
| menus | 메뉴 | 메뉴 한 가지 | id |
| orders | 주문 | 「주문하기」 한 번 | id |
| order_items | 주문에 담긴 메뉴 | 어느 주문의 어느 메뉴 | id |

## 2. menus의 열과 규칙(도메인)

| 열 | 담는 값 | 규칙 |
|---|---|---|
| id | 메뉴 번호 | 비면 안 됨 · 겹치면 안 됨 (기본키) |
| name | 메뉴 이름 | 비면 안 됨 · 겹치면 안 됨 |
| price | 값(원) — 정수 | 비면 안 됨 |
| category | 커피 · 음료 · 디저트 | 비면 안 됨 |
| description | 설명 | 비워도 됨 |

## 3. 외래키

| 열 | 가리키는 곳 |
|---|---|
| order_items.order_id | orders.id |
| order_items.menu_id | menus.id |

## 4. 관계

- 주문 하나에 담긴 메뉴 여럿 — orders와 order_items는 1 : N
- 메뉴 하나도 여러 주문에 담김 — menus와 orders는 N : M (가운데 order_items가 둘을 이음)

## 5. 1번 주문을 테이블에 담으면

- orders에 한 줄 — 1번 주문, 합계 7500원
- order_items에 두 줄 — (1번 주문, 1번 메뉴 아메리카노) · (1번 주문, 6번 메뉴 소금빵)
