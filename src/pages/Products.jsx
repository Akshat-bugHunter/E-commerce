
import React, { useEffect, useState } from "react";
import { useInventory } from "../context/InventoryContext";
import { useCart } from "../context/CartContext";
import { useDebounce } from "../hooks/useDebounce";

const Products = () => {
  const { products, fetchProducts, loading } = useInventory();
  const { addToCart } = useCart();

  const [search, setSearch] = useState("");
  const debouncedSearch = useDebounce(search);

  useEffect(() => {
    const controller = new AbortController();
    fetchProducts(controller.signal);

    return () => controller.abort();
  }, []);

  const filtered = products.filter((p) =>
    p.title.toLowerCase().includes(debouncedSearch.toLowerCase())
  );

  if (loading) return <h2>Loading...</h2>;

  return (
    <div>
      <input
        placeholder="Search products..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <button onClick={() => fetchProducts(new AbortController().signal)}>
        Sync Products
      </button>

      <div className="grid">
        {filtered.map((p) => (
          <div key={p.id}>
            <img src={p.image} width="100" />
            <h4>{p.title}</h4>
            <p>₹{p.price}</p>
            <p>Stock: {p.count}</p>

            <button
              disabled={p.count === 0}
              onClick={() => addToCart(p)}
            >
              {p.count === 0 ? "Out of Stock" : "Add to Cart"}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Products;