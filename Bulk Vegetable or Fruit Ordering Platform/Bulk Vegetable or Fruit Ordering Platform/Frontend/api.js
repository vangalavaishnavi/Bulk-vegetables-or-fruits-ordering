const BASE_URL = "http://localhost:5000";

export const getProducts = () =>
  fetch(`${BASE_URL}/products`).then(res => res.json());

export const placeOrder = (data) =>
  fetch(`${BASE_URL}/orders`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  }).then(res => res.json());

export const trackOrder = (id) =>
  fetch(`${BASE_URL}/orders/${id}`).then(res => res.json());

export const getAllOrders = () =>
  fetch(`${BASE_URL}/admin/orders`).then(res => res.json());

export const deliverOrder = (id) =>
  fetch(`${BASE_URL}/admin/orders/${id}`, { method: "PUT" });
