// server/routes/orders.js — 주문 라우터 : /orders 주소 (DAY51)
import express from 'express';
import { menus, orders } from '../data.js';

const router = express.TODO 4();

// ① 주문 목록 — GET /orders
router.get('/', (req, res) => {
  res.json({ data: orders });
});

// ② 주문하기 — POST /orders (본문은 담은 메뉴의 번호 {"items":[3,5]})
router.post('/', (req, res) => {
  const { items } = req.body ?? {};
  if (!items || items.length === 0) {
    return res.status(400).json({
      error: { message: '담은 메뉴가 없습니다' },
    });
  }
  const picked = items.map((id) => menus.find((m) => m.id === id));
  if (picked.some((menu) => menu === undefined)) {
    return res.status(400).json({
      error: { message: '없는 메뉴가 있습니다' },
    });
  }
  // 합계는 보낸 값이 아니라 서버의 메뉴 값으로 셈
  const total = picked.reduce((sum, menu) => sum + menu.price, 0);
  const order = {
    // 지운 주문이 있어도 겹치지 않는 번호
    id: Math.max(0, ...orders.map((o) => o.id)) + 1,
    items: items,
    total: total,
    createdAt: new Date(),
  };
  orders.push(order);
  res.status(201).json({ data: order });
});

// ③ 주문 취소 — DELETE /orders/3 (204는 본문 없이)
router.TODO 5('/:id', (req, res) => {
  const id = Number(req.params.id);
  const index = orders.findIndex((o) => o.id === id);
  if (index === -1) {
    return res.status(404).json({
      error: { message: '주문을 찾을 수 없습니다' },
    });
  }
  orders.splice(index, 1);
  res.status(TODO 6).end();
});

export default router;
