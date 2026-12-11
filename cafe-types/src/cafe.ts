// 카페 앱의 데이터 모양 — DAY 42에 React 앱(src/types.ts)으로 옮겨 씁니다

// 분류 — 이 셋 가운데 하나만 됩니다(리터럴 union)
type Category = "커피" | "음료" | "디저트";

// 메뉴 하나의 모양 — 설명(desc)은 없어도 됩니다(optional)
interface MenuItem {
  id: number;
  name: string;
  price: number;
  category: Category;
  desc?: string;
}

const cart: MenuItem[] = [
  { id: 1, name: "아메리카노", price: 4000, category: "커피", desc: "깊고 고소한 기본 커피" },
  { id: 6, name: "소금빵", price: 3500, category: "디저트" },
];

// 장바구니 합계 — 메뉴 배열을 받아 숫자를 돌려줍니다
function cartTotal(items: MenuItem[]): number {
  return items.reduce((sum, menu) => sum + menu.price, 0);
}

console.log(`합계 ${cartTotal(cart)}원`);
