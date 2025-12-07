import React, { createContext, useContext, useReducer } from "react";

const CartContext = createContext();

const initialState = {
  cartItems: [],
};

function cartReducer(state, action) {
  switch (action.type) {
    case "ADD_ITEM": {
      const product = action.payload.product;
      const existing = state.cartItems.find(
        (item) => item.id === product.id
      );

      if (existing) {
        return {
          ...state,
          cartItems: state.cartItems.map((item) =>
            item.id === product.id
              ? { ...item, quantity: item.quantity + 1 }
              : item
          ),
        };
      }

      return {
        ...state,
        cartItems: [
          ...state.cartItems,
          { ...product, quantity: 1 },
        ],
      };
    }

    case "REMOVE_ITEM": {
      const { id } = action.payload;
      return {
        ...state,
        cartItems: state.cartItems.filter(
          (item) => item.id !== id
        ),
      };
    }

    // ⭐ Your lab requirement: UPDATE_ITEM_QUANTITY
    case "UPDATE_ITEM_QUANTITY": {
      const { id, quantity } = action.payload;

      // quantity replaces old quantity (not added to it)
      const updated = state.cartItems
        .map((item) =>
          item.id === id ? { ...item, quantity } : item
        )
        // optional: remove items if quantity <= 0
        .filter((item) => item.quantity > 0);

      return {
        ...state,
        cartItems: updated,
      };
    }

    default:
      return state;
  }
}

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(cartReducer, initialState);

  const addToCart = (product) => {
    dispatch({ type: "ADD_ITEM", payload: { product } });
  };

  const removeFromCart = (id) => {
    dispatch({ type: "REMOVE_ITEM", payload: { id } });
  };

  // ⭐ Your lab requirement: updateItemQuantity
  const updateItemQuantity = (id, quantity) => {
    dispatch({
      type: "UPDATE_ITEM_QUANTITY",
      payload: { id, quantity: Number(quantity) },
    });
  };

  // ⭐ Your lab requirement: getCartTotal
  const getCartTotal = () =>
    state.cartItems.reduce(
      (acc, item) => acc + item.price * item.quantity,
      0
    );

  const value = {
    cartItems: state.cartItems,
    addToCart,
    removeFromCart,
    updateItemQuantity,
    getCartTotal,
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);
