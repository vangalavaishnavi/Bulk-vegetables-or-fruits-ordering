import { useEffect, useState } from "react";
import { getProducts } from "../api";

export default function Products() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    getProducts().then(setProducts);
  }, []);

  return (
    <>
      <h2>Product Catalogue</h2>
      <ul>
        {products.map(p => (
          <li key={p.id}>
            {p.name} - ₹{p.price}/kg
          </li>
        ))}
      </ul>
    </>
  );
}
