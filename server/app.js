// server/app.js — 오즈 카페 API : 메뉴와 주문 라우트 (DAY50)
import express from 'express';
import { readFile } from 'node:fs/promises';
import path from 'node:path';

const app = express();
const PORT = process.env.PORT || 8081;

// 서버를 켤 때 메뉴와 주문 파일을 한 번 읽어 배열로 — 메모리에만 있음
const menusPath = path.join('..', 'public', 'menus.json');
const ordersPath = path.join('data', 'orders.json');
const menus = JSON.parse(await readFile(menusPath, 'utf8'));
const orders = JSON.parse(await readFile(ordersPath, 'utf8'));

// POST로 온 JSON 본문을 req.body에 넣는 줄 (미들웨어는 DAY 51)
app.use(express.TODO 1());

// ① 서버 확인 — GET /
app.get('/', (req, res) => {
  res.send('오즈 카페 API');
});

// ② 메뉴 목록 — GET /menus, 값으로 거르기 — GET /menus?max=4500
app.get('/menus', (req, res) => {
  const { max } = req.TODO 2;
  const found = max
    ? menus.filter((m) => m.price <= Number(max))
    : menus;
  res.json(found);
});

// ③ 메뉴 하나 — GET /menus/2
app.get('/menus/TODO 3', (req, res) => {
  const menu = menus.find((m) => m.id === Number(req.TODO 4.id));
  if (!menu) {
    return res.status(404).json({
      message: '메뉴를 찾을 수 없습니다',
    });
  }
  res.json(menu);
});

// ④ 주문 목록 — GET /orders
app.get('/orders', (req, res) => {
  res.json(orders);
});

// ⑤ 주문하기 — POST /orders (본문은 담은 메뉴의 번호 {"items":[3,5]})
app.TODO 5('/orders', (req, res) => {
  const { items } = req.body;
  if (!items || items.length === 0) {
    return res.status(400).json({ message: '담은 메뉴가 없습니다' });
  }
  const picked = items.map((id) => menus.find((m) => m.id === id));
  if (picked.some((menu) => menu === undefined)) {
    return res.status(400).json({ message: '없는 메뉴가 있습니다' });
  }
  // 합계는 보낸 값이 아니라 서버의 메뉴 값으로 셈
  const total = picked.reduce((sum, menu) => sum + menu.price, 0);
  const order = {
    id: orders.length + 1,
    items: items,
    total: total,
    createdAt: new Date(),
  };
  orders.push(order);
  res.status(TODO 6).json(order);
});

app.listen(PORT, (error) => {
  if (error) throw error; // 포트를 이미 쓰는 중이면 여기서 멈춤
  console.log(`http://localhost:${PORT} 에서 요청을 기다립니다`);
});
