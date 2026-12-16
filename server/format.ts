// server/format.ts — 메뉴 하나를 한 줄 글자로 내보내는 모듈 (DAY48)
// public/menus.json의 메뉴 하나 — 여기서 쓰는 칸만
export interface MenuItem {
  id: number;
  name: string;
  price: number;
  desc: string;
}

export function formatMenu(menu: MenuItem): string {
  return `${menu.id}. ${menu.name} ${menu.price}원`;
}
