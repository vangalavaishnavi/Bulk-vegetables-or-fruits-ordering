import { useState } from "react";
import { trackOrder } from "../api";

export default function TrackOrder() {
  const [id, setId] = useState("");
  const [order, setOrder] = useState(null);

  const search = async () => {
    setOrder(await trackOrder(id));
  };

  return (
    <>
      <h2>Track Order</h2>
      <input placeholder="Order ID" onChange={e => setId(e.target.value)} />
      <button onClick={search}>Check</button>

      {order && <p>Status: {order.status}</p>}
    </>
  );
}
