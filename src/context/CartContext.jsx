
import { createContext, useState, useEffect } from "react";

export const CartContext = createContext();

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState(() => {
    const savedCart = localStorage.getItem("bareeza-cart");

    return savedCart ? JSON.parse(savedCart) : [];
  });

  useEffect(() => {
    localStorage.setItem(
      "bareeza-cart",
      JSON.stringify(cartItems)
    );
  }, [cartItems]);

  // Add product to cart
  const addToCart = (product, selectedSize = "") => {
    setCartItems((previousItems) => {
      const existingItem = previousItems.find(
        (item) =>
          item.code === product.code &&
          item.selectedSize === selectedSize
      );

      if (existingItem) {
        return previousItems.map((item) =>
          item.code === product.code &&
          item.selectedSize === selectedSize
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [
        ...previousItems,
        {
          ...product,
          selectedSize,
          quantity: 1,
        },
      ];
    });
  };

  // Increase or decrease quantity
  const updateQuantity = (code, selectedSize, change) => {
    setCartItems((previousItems) =>
      previousItems
        .map((item) =>
          item.code === code &&
          item.selectedSize === selectedSize
            ? {
                ...item,
                quantity: item.quantity + change,
              }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  // Remove product from cart
  const removeFromCart = (code, selectedSize) => {
    setCartItems((previousItems) =>
      previousItems.filter(
        (item) =>
          !(
            item.code === code &&
            item.selectedSize === selectedSize
          )
      )
    );
  };

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        updateQuantity,
        removeFromCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}
