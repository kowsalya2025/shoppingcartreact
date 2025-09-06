import { useEffect, useState } from "react";
import { useCart } from "../hooks/useCart";

export default function ProductList() {
  const [products, setProducts] = useState([]);
  const { addItem } = useCart();

  useEffect(() => {
    async function fetchProducts() {
      const res = await fetch("https://fakestoreapi.com/products"); // Fake API
      const data = await res.json();
      setProducts(data);
    }
    fetchProducts();
  }, []);

  return (
    <div className="products">
      <h2>Products</h2>
      <div className="grid">
        {products.map((p) => (
          <div key={p.id} className="card">
            <img src={p.image} alt={p.title} width="100" />
            <h4>{p.title}</h4>
            <p>${p.price}</p>
            <button onClick={() => addItem(p)}>Add to Cart</button>
          </div>
        ))}
      </div>
    </div>
  );
}
