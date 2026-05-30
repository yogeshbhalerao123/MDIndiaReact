import React from "react";

function ProductList({ products, addToCart }) {
  return (
    <div className="card shadow p-3">
      <h4 className="text-success mb-3">Products</h4>

      {products.map((product) => (
        <div
          key={product.id}
          className="d-flex justify-content-between align-items-center border-bottom py-2"
        >
          <div>
            <h6 className="mb-0">{product.name}</h6>
            <small className="text-muted">${product.price}</small>
          </div>

          <button
            className="btn btn-success btn-sm"
            onClick={() => addToCart(product)}
          >
            Add
          </button>
        </div>
      ))}
    </div>
  );
}

export default ProductList;