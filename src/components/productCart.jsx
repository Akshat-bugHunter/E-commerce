
import React from "react";

const ProductCard = ({ product, onAdd }) => {
  return (
    <div className="border p-3 rounded shadow">
      <img src={product.image} className="h-32 mx-auto" />

      <h3 className="text-sm font-semibold mt-2">
        {product.title}
      </h3>

      <p className="text-gray-500">₹{product.price}</p>
      <p className="text-xs">⭐ {product.rating?.rate}</p>

      <button
        className="bg-black text-white px-3 py-1 mt-2 w-full"
        disabled={product.count === 0}
        onClick={() => onAdd(product)}
      >
        {product.count === 0 ? "Out of Stock" : "Add to Cart"}
      </button>
    </div>
  );
};

export default ProductCard;