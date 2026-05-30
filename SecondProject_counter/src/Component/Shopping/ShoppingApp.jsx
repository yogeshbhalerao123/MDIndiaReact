import React, { useState } from "react";
import ProductList from "./ProductList";
import Cart from "./Cart";

function ShoppingApp() {
  const products = [
    { id: 1, name: "Product A", price: 10 },
    { id: 2, name: "Product B", price: 20 },
    { id: 3, name: "Product C", price: 30 },
  ];

  const [cartItems, setCartItems] = useState([]);

  const addToCart = (product) => {
    setCartItems([...cartItems, product]);
  };

  const removeFromCart = (index) => {
    const updated = cartItems.filter((_, i) => i !== index);
    setCartItems(updated);
  };

  const total = cartItems.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="container mt-5">
      <h2 className="text-center text-primary mb-4">
        🛒 Shopping Cart System
      </h2>

      <div className="row">
        <div className="col-md-6">
          <ProductList products={products} addToCart={addToCart} />
        </div>

        <div className="col-md-6">
          <Cart
            cartItems={cartItems}
            removeFromCart={removeFromCart}
            total={total}
          />
        </div>
      </div>
    </div>
  );
}

export default ShoppingApp;