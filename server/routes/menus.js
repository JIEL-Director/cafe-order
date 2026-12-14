// server/routes/menus.js — 메뉴 라우터 : /menus 주소 (DAY51)
import express from 'express';
import { menus } from '../data.js';

const router = express.Router();

// ① 메뉴 목록 — GET /menus, 값으로 거르기 — GET /menus?max=4500
router.get('/', (req, res) => {
  const { max } = req.query;
  const found = max
    ? menus.filter((m) => m.price <= Number(max))
    : menus;
  res.json({ data: found });
});

// ② 메뉴 하나 — GET /menus/2
router.get('/:id', (req, res) => {
  const menu = menus.find((m) => m.id === Number(req.params.id));
  if (!menu) {
    return res.status(404).json({
      error: { message: '메뉴를 찾을 수 없습니다' },
    });
  }
  res.json({ data: menu });
});

// ③ 메뉴 값 고치기 — PATCH /menus/1 (본문은 {"price":4200})
router.patch('/:id', (req, res) => {
  const menu = menus.find((m) => m.id === Number(req.params.id));
  if (!menu) {
    return res.status(404).json({
      error: { message: '메뉴를 찾을 수 없습니다' },
    });
  }
  const { price } = req.body ?? {};
  if (typeof price !== 'number' || price <= 0) {
    return res.status(400).json({
      error: { message: 'price는 0보다 큰 숫자여야 합니다' },
    });
  }
  menu.price = price;
  res.json({ data: menu });
});

export default router;
