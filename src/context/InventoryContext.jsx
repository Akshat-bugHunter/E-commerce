import React, { createContext, useContext, useState } from "react";

const InventoryContext = createContext();

const InventoryProvider = ({ children }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchProducts = async (signal) => {
    try {
      setLoading(true);

      const res = await fetch("https://fakestoreapi.com/products", { signal });
      const data = await res.json();

      const updated = data.map((p) => ({
        ...p,
        count: 10,
      }));

      setProducts(updated);
    } catch (err) {
      if (err.name !== "AbortError") {
        console.error(err);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <InventoryContext.Provider value={{ products, fetchProducts, loading }}>
      {children}
    </InventoryContext.Provider>
  );
};


export const useInventory = () => useContext(InventoryContext);


export default InventoryProvider;