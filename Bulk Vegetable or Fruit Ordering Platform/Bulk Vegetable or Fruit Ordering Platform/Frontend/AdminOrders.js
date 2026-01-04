import { useEffect, useState } from "react";
import { getAllOrders, deliverOrder } from "../api";

export default function AdminOrders() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    getAllOrders().then(setOrders);
  }, []);

  const deliver = async (id) => {
    await deliverOrder(id);
    getAllOrders().then(setOrders);
  };

  return (
    <>
      <h2>Admin Orders</h2>
      {orders.map(o => (
        <div key={o.id}>
          {o.buyerName} - {o.productName} ({o.quantity}) - {o.status}
          {o.status === "Pending" && (
            <button onClick={() => deliver(o.id)}>Deliver</button>
          )}
        </div>
      ))}
    </>
  );
}
