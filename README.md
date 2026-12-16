# 오즈 카페 — 동네 카페 주문 앱

1인 창업가 개발부트캠프 7기 「오즈 카페 함께 만들기」 과제입니다. 날마다 기능을 하나씩 더합니다.

## 실행 방법

```
npm install
npm run dev
```

## 기능 목록

- [x] DAY27 프로젝트 시작 — 강사 템플릿으로 내 저장소 만들기 · 첫 실행
- [x] DAY28 메뉴 카드 — Header · MenuCard · Footer, props
- [x] DAY29 담기 — useState로 담은 개수, useEffect로 탭 제목
- [x] DAY30 메뉴 목록과 거르기 — map · key · filter · 찾는 글자 칸 · 담은 메뉴 배열
- [x] DAY31 페이지 — 메뉴 · 메뉴 하나 · 장바구니 · 없는 주소(react-router)
- [x] DAY32 꾸미기 — Tailwind CSS, 좁은 화면 1칸 → 넓은 화면 2 · 3칸
- [x] DAY33 로그인 — Firebase Authentication, 로그인해야 들어가는 내 주문
- [x] DAY34 주문 저장과 배포 — Firestore에 주문 저장 · 내 주문 · 주문 취소, 보안 규칙, Firebase Hosting
- [x] DAY35 다듬기 — 로그인 확인 중(checking), 머리말의 이메일, 상태 지도
- [x] DAY36 Supabase로 옮겨 보기 — cafe-supabase(로그인 · orders 표 · 행 보안)
- [x] DAY37 장바구니를 Context로 — CartProvider
- [x] DAY38 장바구니를 Zustand로 — cartStore : create · set
- [x] DAY39 메뉴 불러오기와 가볍게 — useFetch · memo · useCallback · lazy
- [x] DAY40 가게 소개 페이지 — cafe-intro(Next.js), metadata · title.template, 메뉴 페이지
- [x] DAY41 데이터에 타입 — cafe-types(TypeScript), 분류 union · MenuItem interface · 합계 함수
- [x] DAY42 TypeScript 붙이기 — MenuCard.tsx · cartStore.ts, tsc 검사
- [x] DAY43 메뉴와 주문을 테이블로 — db/cafe-model.md(테이블 세 개 · 기본키 · 외래키 · 관계), db/cafe.sql(같은 설계의 SQL — DAY44에 실행)
- [x] DAY44 메뉴와 주문을 SQL로 읽고 쓰기 — db/queries.sql(SELECT · INSERT · UPDATE · DELETE · JOIN)
- [x] DAY45 판매 통계와 주문 한 묶음 — db/stats.sql(GROUP BY · ORDER BY · HAVING · 트랜잭션)
- [x] DAY46 메뉴와 주문을 MongoDB 문서로 — db/cafe-mongo.js(insertMany · insertOne · find · updateOne · deleteOne)
- [x] DAY47 카페 표를 다시 설계하기 — db/cafe_v2.sql(분류 표로 정규화 · 수량 · NOT NULL · 복합 기본키 · ON DELETE CASCADE)
- [x] DAY48 메뉴판 파일 만들기 — server(Node.js) : fs · path로 public/menus.json 읽고 쓰기, ES 모듈 · npm scripts
- [x] DAY49 매출 요약 만들기 — server/sales.js : async · await, Promise.all, try · catch(ENOENT)
- [x] DAY50 메뉴와 주문 API 만들기 — server/app.js(Express) : GET /menus · /menus/:id · ?max= · /orders, POST /orders
- [x] DAY51 미들웨어와 라우터 분리 — server : 요청 로그 · CORS · express.Router · 응답 형식 { data } · { error }
- [x] DAY52 메뉴와 주문을 모델로 — db/orm(TypeScript : 표의 모양 interface · Sequelize 모델 · 관계 · findAll · create · update · destroy · include)
- [ ] DAY53 메뉴와 주문을 MySQL에 저장하기 — server(TypeScript) : Sequelize 모델(Menu · Order · OrderItem)로 oz_cafe 읽고 쓰기
