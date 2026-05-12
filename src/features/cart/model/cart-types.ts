export interface CartLine {
  productId: string;
  quantity: number;
}

export interface CartState {
  lines: readonly CartLine[];
}

export type CartAction =
  | { type: "cart/add"; payload: CartLine }
  | { type: "cart/remove"; payload: { productId: string } }
  | { type: "cart/clear" };
