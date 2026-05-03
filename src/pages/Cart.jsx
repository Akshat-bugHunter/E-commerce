
import React from "react";
import { useCart } from "../context/CartContext";

const Cart = () => {
  const { cart, removeFromCart, totalPrice } = useCart();

  return (
    <div>
      <h2>Cart</h2>

      {cart.map((item) => (
        <div key={item.id}>
          <img src={item.image} width="80" />
          <h4>{item.title}</h4>
          <p>Rs.{item.price}</p>
          <p>Qty: {item.quantity}</p>

          <button onClick={() => removeFromCart(item.id)}>
            Remove
          </button>
        </div>
      ))}

      <h3>Total: Rs.{totalPrice}</h3>
    </div>
  );
};

export default Cart;