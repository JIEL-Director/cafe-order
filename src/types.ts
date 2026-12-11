// 카페 앱의 데이터 모양 — DAY 41의 cafe-types/src/cafe.ts에서 옮김(export를 붙임)
export type Category = "커피" | "음료" | "디저트";

export interface MenuItem {
  id: number;
  name: string;
  price: number;
  category: Category;
  desc?: string;
}
