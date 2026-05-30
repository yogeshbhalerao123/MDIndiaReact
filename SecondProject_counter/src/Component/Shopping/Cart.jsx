import React from "react";

function Cart({ cartItems, removeFromCart, total }) {
  return (
    <div className="card shadow p-3">
      <h4 className="text-danger mb-3">Cart</h4>

      {cartItems.length === 0 ? (
        <p className="text-muted">Cart is empty</p>
      ) : (
        <>
          {cartItems.map((item, index) => (
            <div
              key={index}
              className="d-flex justify-content-between align-items-center border-bottom py-2"
            >
              <div>
                <h6 className="mb-0">{item.name}</h6>
                <small className="text-muted">${item.price}</small>
              </div>

              <button
                className="btn btn-danger btn-sm"
                onClick={() => removeFromCart(index)}
              >
                Remove
              </button>
            </div>
          ))}

          <hr />
          <h5 className="text-end text-primary">
            Total: ${total}
          </h5>
        </>
      )}
    </div>
  );
}

export default Cart;