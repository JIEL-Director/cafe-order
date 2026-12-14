// server/data.js — 메뉴와 주문 파일을 한 번 읽어 배열로 (DAY51)
// 서버를 켤 때 한 번 — 메뉴 · 주문 라우터가 이 배열을 함께 씀(메모리)
import { readFile } from 'node:fs/promises';
import path from 'node:path';

const menusPath = path.join('..', 'public', 'menus.json');
const ordersPath = path.join('data', 'orders.json');
export const menus = JSON.parse(await readFile(menusPath, 'utf8'));
export const orders = JSON.parse(await readFile(ordersPath, 'utf8'));
