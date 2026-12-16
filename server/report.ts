// server/report.ts — 메뉴 파일을 읽어 메뉴판 파일 쓰기 (DAY48)
import fs from 'node:fs';
import path from 'node:path';
import { formatMenu } from './format.ts';
import type { MenuItem } from './format.ts';

// ① 읽기 — 카페 앱(React)이 쓰는 public/menus.json을 배열로
const menusPath = path.join('..', 'public', 'menus.json');
const text = fs.readFileSync(menusPath, 'utf8');
const menus: MenuItem[] = JSON.parse(text);
console.log(`${menusPath}에서 메뉴 ${menus.length}가지를 읽었습니다`);

// ② 메뉴 찍기
menus.forEach((menu) => console.log(formatMenu(menu)));

// ③ 쓰기 — 메뉴마다 두 줄(이름과 값, 설명), out 폴더에 메뉴판 파일
const lines = menus.map((m) => `${formatMenu(m)}\n   ${m.desc}`);
fs.mkdirSync('out', { recursive: true });
const boardPath = path.join('out', 'menu-board.txt');
fs.writeFileSync(boardPath, lines.join('\n\n') + '\n');
console.log(`${boardPath}에 메뉴판을 썼습니다`);
