// server/format.js — 메뉴 하나를 한 줄 글자로 내보내는 모듈 (DAY48)
export function formatMenu(menu) {
  return `${menu.id}. ${menu.name} ${menu.price}원`;
}
