// server/sales.js — 메뉴와 주문을 함께 읽어 매출 요약 쓰기 (DAY49)
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import path from 'node:path';

try {
  // ① 함께 읽기 — 두 파일을 함께 시작하고, 둘 다 끝날 때까지 기다림
  const texts = await Promise.all([
    readFile(path.join('..', 'public', 'menus.json'), 'utf8'),
    readFile(path.join('data', 'orders.json'), 'utf8'),
  ]);
  const menus = JSON.parse(texts[0]);
  const orders = JSON.parse(texts[1]);

  // ② 주문마다 담긴 메뉴 이름과 합계 한 줄, 끝에 매출
  const nameOf = (id) => menus.find((m) => m.id === id).name;
  const lines = orders.map((order) => {
    const names = order.items.map(nameOf).join(', ');
    return `${order.id}번 주문 — ${names} (${order.total}원)`;
  });
  const sales = orders.reduce((sum, order) => sum + order.total, 0);
  lines.push(`매출 ${sales}원 (주문 ${orders.length}건)`);
  lines.forEach((line) => console.log(line));

  // ③ 쓰기 — out 폴더가 없으면 만들고 요약 파일을 씀
  await mkdir('out', { recursive: true });
  const salesPath = path.join('out', 'sales.txt');
  await writeFile(salesPath, lines.join('\n') + '\n');
  console.log(`${salesPath}에 매출 요약을 썼습니다`);
} catch (err) {
  if (err.code === 'ENOENT') {
    console.log(`파일이 없습니다 — ${err.path}`);
  } else {
    throw err; // 생각하지 못한 오류는 다시 던짐
  }
}
