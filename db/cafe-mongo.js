// db/cafe-mongo.js — 오즈 카페의 메뉴와 주문을 MongoDB 문서로 (DAY46)
// Compass로 내 Atlas 클러스터에 접속한 뒤 >_ Open MongoDB shell에서
// 한 묶음(①~⑥)씩 붙여 넣습니다. ①은 처음 한 번만 넣습니다.
// DAY 34~42의 Firestore 주문처럼 주문 하나를 문서 하나로 —
// 담은 메뉴는 문서 안의 배열(items)에 담습니다.

use oz_cafe

// ① 넣기(여럿) — 메뉴 일곱 (db/cafe.sql의 menus와 같은 값, _id는 메뉴 번호)
db.menus.insertMany([
  { _id: 1, name: "아메리카노", price: 4000, category: "커피",
    description: "깊고 고소한 기본 커피" },
  { _id: 2, name: "카페 라테", price: 4500, category: "커피",
    description: "우유를 넉넉히 넣은 커피" },
  { _id: 3, name: "바닐라 라테", price: 5000, category: "커피",
    description: "바닐라 시럽을 더한 라테" },
  { _id: 4, name: "자몽 에이드", price: 5000, category: "음료",
    description: "상큼한 자몽과 탄산" },
  { _id: 5, name: "유자차", price: 4500, category: "음료",
    description: "따뜻한 유자차" },
  { _id: 6, name: "소금빵", price: 3500, category: "디저트",
    description: "겉은 바삭, 속은 촉촉" },
  { _id: 7, name: "치즈 케이크", price: 6000, category: "디저트",
    description: "진한 크림치즈 케이크" }
])

// ② 넣기(하나) — 1번 주문 : 담은 메뉴는 items 배열에, 합계 · 주문한 때와 함께
db.orders.insertOne({
  items: [
    { menuId: 1, name: "아메리카노", price: 4000 },
    { menuId: 6, name: "소금빵", price: 3500 }
  ],
  total: 7500,
  createdAt: new Date("2026-11-11T10:30:00+09:00")
})

// ③ 조건으로 읽기 — 커피 가운데 4500원 이상, 이름과 값만
db.menus.find(
  { category: "커피", price: { $gte: 4500 } },
  { name: 1, price: 1, _id: 0 }
)

// ④ 문서 안의 필드로 읽기 — 소금빵이 담긴 주문의 합계
db.orders.find({ "items.name": "소금빵" }, { total: 1, _id: 0 })

// ⑤ 고치기 — 아메리카노 값을 4200원으로
db.menus.updateOne({ name: "아메리카노" }, { $set: { price: 4200 } })

// ⑥ 지우기 — 유자차를 지우고 남은 메뉴 수
db.menus.deleteOne({ name: "유자차" })
db.menus.countDocuments({})
