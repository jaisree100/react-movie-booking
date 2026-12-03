import { createContext, useContext, useState } from 'react';


const CartContext = createContext(null);


export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState([]);
  const addToCart = (movie) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item._id === movie._id);
      if (existing) {
        return prev.map((item) => item._id === movie._id ? { ...item, qty: item.qty + 1 } : item);
      }
      return [...prev, { ...movie, qty: 1 }];
    });
  };
  const increaseQty = (id) => {
    setCartItems((prev) =>prev.map((item) => item._id === id ? { ...item, qty: item.qty + 1 } : item));
  };
  const decreaseQty = (id) => {
    setCartItems((prev) =>prev.map((item) =>item._id === id ? { ...item, qty: item.qty - 1 } : item).filter((item) => item.qty > 0));
  };
  const removeFromCart = (id) => {
    setCartItems((prev) => prev.filter((item) => item._id !== id));
  };
  const totalCount = cartItems.reduce((sum, item) => sum + item.qty, 0);
  const totalAmount = cartItems.reduce((sum, item) => sum + Number(item.ticketprice || 0) * item.qty,0);
  return (
    <CartContext.Provider
      value={{cartItems,addToCart,increaseQty,decreaseQty,removeFromCart,totalCount,totalAmount}}
    >
      {children}
    </CartContext.Provider>
  );
}
export function useCart() {
  return useContext(CartContext);
}