import { useState } from "react";
import { placeOrder } from "../api";

export default function PlaceOrder() {
  const [form, setForm] = useState({});
  const [orderId, setOrderId] = useState(null);

  const submit = async () => {
    const res = await placeOrder(form);
    setOrderId(res.orderId);
  };

  return (
    <>
      <h2>Place Order</h2>
      <input placeholder="Buyer Name" onChange={e => setForm({...form, buyerName: e.target.value})}/>
      <input placeholder="Product Name" onChange={e => setForm({...form, productName: e.target.value})}/>
      <input placeholder="Quantity" onChange={e => setForm({...form, quantity: e.target.value})}/>
      <input placeholder="Address" onChange={e => setForm({...form, address: e.target.value})}/>
      <button onClick={submit}>Order</button>

      {orderId && <p>Your Order ID: {orderId}</p>}
    </>
  );
}
