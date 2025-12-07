import React, { useState, useEffect } from "react";
import { BASE_URL } from "../config";

export default function Orders() {
  const [orders, setOrders] = useState([]);

  const fetchOrders = async () => {
    try {
      const res = await fetch(`${BASE_URL}/orders`);
      const data = await res.json();
      setOrders(data);
    } catch (err) {
      console.error("Error fetching orders", err);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  if (orders.length === 0) {
    return (
      <div className="pa4">
        <h2 className="f3">Orders</h2>
        <p>You don’t have any orders yet.</p>
      </div>
    );
  }

  return (
    <div className="pa4">
      <h2 className="f3 mb3">Orders</h2>

      {orders.map((order) => (
        <div key={order.id} className="ba b--black-10 pa3 mv2">
          <div className="b mb2">Order #{order.id}</div>

          {/* The exact structure depends on your API.
             This is a common pattern: order.items + order.total */}
          <ul className="pl3">
            {order.items &&
              order.items.map((item) => (
                <li key={item.id}>
                  {item.name} x {item.quantity} – $
                  {(item.price * item.quantity).toFixed(2)}
                </li>
              ))}
          </ul>

          {order.total && (
            <div className="mt2">
              <span className="b">Total:</span> ${order.total.toFixed(2)}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
