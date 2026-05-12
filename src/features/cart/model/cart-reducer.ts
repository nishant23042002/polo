import type { CartAction, CartState } from "@/features/cart/model/cart-types";

export const initialCartState: CartState = {
  lines: [],
};

export function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case "cart/add": {
      const existingLine = state.lines.find(
        (line) => line.productId === action.payload.productId,
      );

      if (!existingLine) {
        return {
          lines: [...state.lines, action.payload],
        };
      }

      return {
        lines: state.lines.map((line) =>
          line.productId === action.payload.productId
            ? { ...line, quantity: line.quantity + action.payload.quantity }
            : line,
        ),
      };
    }
    case "cart/remove":
      return {
        lines: state.lines.filter((line) => line.productId !== action.payload.productId),
      };
    case "cart/clear":
      return initialCartState;
    default:
      return state;
  }
}
