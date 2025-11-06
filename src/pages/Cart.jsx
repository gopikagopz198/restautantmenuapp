import React from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { useSelector, useDispatch } from "react-redux";
import { removeItem, increaseQty, decreaseQty, clearCart } from "../redux/cartSlice";
import { Link } from "react-router-dom";

function Cart() {
  const dispatch = useDispatch();
  const { items, totalQuantity } = useSelector((state) => state.cart);

  // Calculate total amount dynamically
  const totalAmount = items.reduce((acc, item) => acc + item.price * item.quantity, 0);

  const handleCheckout = () => {
    if (items.length === 0) {
      alert("⚠️ Your cart is empty! Add some delicious food first.");
    } else {
      alert(
        `🎉 Thank you for your order...! Your food will be delivered soon! 🍽️❤️`
      );
      dispatch(clearCart());
    }
  };

  return (
    <>
      <Header />
      <div className="container py-5">
        <h2 className="fw-bold text-center mb-4 text-primary">🛒 Your Cart</h2>

        {items.length === 0 ? (
          <>
            <p className="text-center">Your cart is empty.</p>
          <div className="d-flex justify-content-center mt-3">
  <Link to="/menu">
    <button className="btn btn-success px-4">
      Back to Menu
    </button>
  </Link>
</div>

          </>
        ) : (
          <>
            <div className="table-responsive">
              <table className="table align-middle shadow-sm">
                <thead className="table-primary">
                  <tr>
                    <th>Item</th>
                    <th>Price</th>
                    <th>Qty</th>
                    <th>Total</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {items.map((item) => (
                    <tr key={item.id}>
                      <td>
                        <div className="d-flex align-items-center">
                          <img
                            src={item.img}
                            alt={item.name}
                            width="70"
                            className="rounded me-3"
                          />
                          <h6 className="mb-0">{item.name}</h6>
                        </div>
                      </td>
                      <td>₹{item.price}</td>
                      <td>
                        <div className="btn-group">
                          <button
                            className="btn btn-outline-primary btn-sm"
                            onClick={() => dispatch(decreaseQty(item.id))}
                          >
                            -
                          </button>
                          <button className="btn btn-light btn-sm px-3">{item.quantity}</button>
                          <button
                            className="btn btn-outline-primary btn-sm"
                            onClick={() => dispatch(increaseQty(item.id))}
                          >
                            +
                          </button>
                        </div>
                      </td>
                      <td>₹{item.price * item.quantity}</td>
                      <td>
                        <button
                          className="btn btn-danger btn-sm"
                          onClick={() => dispatch(removeItem(item.id))}
                        >
                          Remove
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="row justify-content-center mt-4">
              <div className="col-md-4">
                <div className="border rounded p-3 shadow-sm">
                  <h5 className="fw-bold mb-3">Order Summary</h5>
                  <div className="d-flex justify-content-between mb-2">
                    <span>Total Items:</span>
                    <span>{totalQuantity}</span>
                  </div>
                  <div className="d-flex justify-content-between mb-2">
                    <span>Total Amount:</span>
                    <span>₹{totalAmount}</span>
                  </div>
                  <hr />
                  <button className="btn btn-success w-100 mt-3" onClick={handleCheckout}>
                    Checkout
                  </button>
                  <Link to="/menu">
                    <button className="btn btn-secondary w-100 mt-2">Back to Menu</button>
                  </Link>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
      <Footer />
    </>
  );
}

export default Cart;
