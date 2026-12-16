// server/routes/menus.ts — 메뉴 라우터 : /menus 주소 (DAY53)
import express from 'express';
import { Menu } from '../models.ts';

const router = express.Router();

// 요청 본문의 모양 — 보내는 쪽이 칸을 빠뜨릴 수 있어 ?(없을 수 있음)
interface MenuBody {
  price?: number;
}

// ① 메뉴 목록 — GET /menus, 값으로 거르기 — GET /menus?max=4500
router.get('/', async (req, res) => {
  const { max } = req.query;
  const menus = await Menu.findAll({ order: [['id', 'ASC']] });
  const found = max
    ? menus.filter((m) => m.price <= Number(max))
    : menus;
  res.json({ data: found });
});

// ② 메뉴 하나 — GET /menus/2
router.get('/:id', async (req, res) => {
  const menu = await Menu.findByPk(req.params.id);
  if (!menu) {
    return res.status(404).json({
      error: { message: '메뉴를 찾을 수 없습니다' },
    });
  }
  res.json({ data: menu });
});

// ③ 메뉴 값 고치기 — PATCH /menus/1 (본문은 {"price":4200})
router.patch('/:id', async (req, res) => {
  const menu = await Menu.findByPk(req.params.id);
  if (!menu) {
    return res.status(404).json({
      error: { message: '메뉴를 찾을 수 없습니다' },
    });
  }
  const { price }: MenuBody = req.body ?? {};
  if (typeof price !== 'number' || price <= 0) {
    return res.status(400).json({
      error: { message: 'price는 0보다 큰 숫자여야 합니다' },
    });
  }
  menu.price = price;
  await menu.save(); // 바뀐 칸만 UPDATE
  res.json({ data: menu });
});

export default router;
