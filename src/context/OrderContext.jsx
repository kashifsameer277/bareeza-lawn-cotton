
import { createContext, useState, useEffect } from "react";

export const OrderContext = createContext();

export function OrderProvider({ children }) {
  const [orders, setOrders] = useState(() => {
    const savedOrders = localStorage.getItem("bareeza-orders");

    return savedOrders ? JSON.parse(savedOrders) : [];
  });

  useEffect(() => {
    localStorage.setItem(
      "bareeza-orders",
      JSON.stringify(orders)
    );
  }, [orders]);

  const addOrder = (newOrder) => {
    setOrders((previousOrders) => [
      ...previousOrders,
      newOrder,
    ]);
  };
  const updateOrderStatus = (orderNumber, newStatus) => {
  setOrders((previousOrders) =>
    previousOrders.map((order) =>
      order.orderNumber === orderNumber
        ? { ...order, status: newStatus }
        : order
    )
  );
};
  return (
    <OrderContext.Provider value={{ orders, addOrder, updateOrderStatus }}>
      {children}
    </OrderContext.Provider>
  );
}
