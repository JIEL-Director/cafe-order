// db/orm/check.ts — 모델로 메뉴와 주문 다루기 (DAY52)
// DAY44 db/queries.sql의 ①~⑤를 Sequelize 모델로 합니다
import { sequelize, Menu, Order, OrderItem } from './models.ts';

// ① 읽기 — 분류가 커피인 메뉴의 이름과 값
const coffees = await Menu.findAll({
  attributes: ['name', 'price'],
  where: { category: '커피' },
});
coffees.forEach((m) => console.log(m.name, m.price));

// ② 넣기 — 8번 메뉴 레몬 마들렌
await Menu.create({
  id: 8, name: '레몬 마들렌', price: 3000,
  category: '디저트', description: '레몬 향 버터 마들렌',
});

// ③ 고치기 — 8번 메뉴의 값을 3200원으로
await Menu.update({ price: 3200 }, { where: { id: 8 } });
const lemon = await Menu.findByPk(8);   // 못 찾으면 null
console.log(lemon?.price);

// ④ 지우기 — 넣어 본 8번 메뉴, 남은 메뉴 수
await Menu.destroy({ where: { id: 8 } });
console.log(await Menu.count());

// ⑤ 잇기 — 1번 주문에 담긴 메뉴의 이름과 값, 주문 합계
const order = await Order.findByPk(1, {
  include: { model: OrderItem, include: [Menu] },
  order: [[OrderItem, 'id', 'ASC']],   // 담긴 차례대로(ORDER BY)
});
order?.OrderItems?.forEach((item) => {
  console.log(item.Menu?.name, item.Menu?.price);
});
console.log(order?.total);

await sequelize.close();
