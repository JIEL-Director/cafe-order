// server/routes/orders.ts — 주문 라우터 : /orders 주소 (DAY53)
import express from 'express';
import { Menu, Order, OrderItem } from '../models.ts';
import type { MenuModel } from '../models.ts';

const router = express.Router();

// 요청 본문의 모양 — 담은 메뉴의 번호들(보내는 쪽이 빠뜨릴 수 있어 ?)
interface OrderBody {
  items?: number[];
}

// 주문과 함께 읽을 것 — 담긴 메뉴(order_items)와 그 메뉴의 이름 · 값
const withItems = {
  model: OrderItem,
  attributes: ['id', 'menu_id'],
  include: [{ model: Menu, attributes: ['name', 'price'] }], // 안쪽 include는 배열로
};

// ① 주문 목록 — GET /orders
router.get('/', async (req, res) => {
  const orders = await Order.findAll({
    TODO 3: withItems,
    order: [['id', 'ASC'], [OrderItem, 'id', 'ASC']],
  });
  res.json({ data: orders });
});

// ② 주문하기 — POST /orders (본문은 담은 메뉴의 번호 {"items":[3,5]})
router.post('/', async (req, res) => {
  const { items }: OrderBody = req.body ?? {};
  if (!items || items.length === 0) {
    return res.status(400).json({
      error: { message: '담은 메뉴가 없습니다' },
    });
  }
  const menus = await Menu.findAll();
  // 담은 번호마다 메뉴를 찾음 — 하나라도 없으면 400
  const picked: MenuModel[] = [];
  for (const id of items) {
    const menu = menus.find((m) => m.id === id);
    if (menu === undefined) {
      return res.status(400).json({
        error: { message: '없는 메뉴가 있습니다' },
      });
    }
    picked.push(menu);
  }
  // 합계는 보낸 값이 아니라 데이터베이스의 메뉴 값으로 셈
  const total = picked.reduce((sum, menu) => sum + menu.price, 0);
  // 주문 한 줄 → 담긴 메뉴마다 한 줄 (번호는 가장 큰 번호 + 1 — 표가 비면 null)
  const maxId: number | null = await Order.TODO 4('id');
  const order = await Order.TODO 5({
    id: (maxId ?? 0) + 1,
    total: total,
    created_at: new Date(),
  });
  const maxItemId: number | null = await OrderItem.max('id');
  for (let i = 0; i < picked.length; i++) {
    await OrderItem.create({
      id: (maxItemId ?? 0) + 1 + i,
      order_id: order.id,
      menu_id: picked[i].id,
    });
  }
  const saved = await Order.findByPk(order.id, {
    include: withItems,
    order: [[OrderItem, 'id', 'ASC']],
  });
  res.status(201).json({ data: saved });
});

// ③ 주문 취소 — DELETE /orders/3 (204는 본문 없이)
router.delete('/:id', async (req, res) => {
  const order = await Order.findByPk(req.params.id);
  if (!order) {
    return res.status(404).json({
      error: { message: '주문을 찾을 수 없습니다' },
    });
  }
  // 담긴 메뉴부터 지움 — order_items가 orders를 가리킴(외래키)
  await OrderItem.TODO 6({ where: { order_id: order.id } });
  await order.destroy();
  res.status(204).end();
});

export default router;
