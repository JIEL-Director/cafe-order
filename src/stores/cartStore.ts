import { create } from "zustand";
import type { MenuItem } from "../types.ts";

// store의 모양 — 담은 메뉴의 배열(cart)과 바꾸는 함수 셋
type CartState = {
  cart: MenuItem[];
  addToCart: (menu: MenuItem) => void;
  removeFromCart: (index: number) => void;
  clearCart: () => void;
};

// 장바구니 store — create 뒤 꺾쇠에 store의 모양(CartState)을 적습니다
export const useCartStore = create<CartState>()((set) => ({
  cart: [],

  // 담기 — 메뉴 객체를 끝에 더한 새 배열
  addToCart: (menu) =>
    set((state) => ({
      cart: [...state.cart, menu],
    })),

  // 빼기 — 장바구니 안의 번호(index)만 뺀 새 배열
  removeFromCart: (index) =>
    set((state) => ({
      cart: state.cart.filter((_, i) => i !== index),
    })),

  // 비우기 — 주문을 마친 뒤
  clearCart: () => set({ cart: [] }),
}));

// 꺼내는 함수(selector) — state의 모양은 위의 CartState
export const selectCartCount = (state: CartState) => state.cart.length;
export const selectCartTotal = (state: CartState) =>
  state.cart.reduce((sum, menu) => sum + menu.price, 0);
