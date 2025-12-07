import React from "react";
import { useCart } from "../state/CartProvider";

export default function Cart() {
  const {
    cartItems,
    updateItemQuantity,
    removeFromCart,
    getCartTotal,
  } = useCart();

  if (cartItems.length === 0) {
    return (
      <div className="pa4">
        <h2>Your cart is empty</h2>
      </div>
    );
  }

  return (
    <div className="pa4">
      <h2 className="f3 mb3">Your Cart</h2>

      {cartItems.map((item) => (
        <div
          key={item.id}
          className="flex items-center justify-between mv2"
        >
          <div>
            <div className="b">{item.name}</div>
            <div>${item.price}</div>
          </div>

          <div className="flex items-center">
            <input
              type="number"
              min="1"
              className="w3 mr2"
              value={item.quantity}
              onChange={(e) =>
                updateItemQuantity(item.id, e.target.value)
              }
            />
            <button
              type="button"
              className="ml2"
              onClick={() => removeFromCart(item.id)}
            >
              Remove
            </button>
          </div>
        </div>
      ))}

      <div className="mt3 b">
        Total: ${getCartTotal().toFixed(2)}
      </div>
    </div>
  );
}
