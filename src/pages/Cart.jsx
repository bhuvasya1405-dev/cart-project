import CartSummary from "../components/CartSummary";
import CartItems from "../components/CartItems";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { useState, useRef } from "react";
import "../styles/cart.css";

export default function Cart() {

  const navigate = useNavigate();

  const cartItems = useSelector(
    (state) => state.cart.cartItems
  );

  const [showPopup, setShowPopup] = useState(false);
  const timerRef = useRef(null);

  if (cartItems.length === 0) {
    return (
      <div style={{ textAlign: "center", marginTop: "50px" }}>
        <h1>Your cart is empty 🛒</h1>

        <button onClick={() => navigate("/dashboard")}>
          Go to Dashboard
        </button>
      </div>
    );
  }

  const handleCheckout = () => {
    setShowPopup(true);

    timerRef.current = setTimeout(() => {
      setShowPopup(false);
      navigate("/dashboard");
    }, 2000);
  };

  const handleClose = () => {
    setShowPopup(false);

    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }
  };

  return (
    <div>

      <div>
        <h1>YOUR CART</h1>
      </div>

      <div>
        {cartItems.map((item) => (
          <CartItems key={item.id} item={item} />
        ))}
      </div>

      <div>
        <CartSummary />
      </div>

      <button
        className="checkout-btn"
        onClick={handleCheckout}
      >
        Checkout
      </button>

      {showPopup && (
        <div className="popup-overlay">

          <div className="popup-box">

            <h2> Thank You!!</h2>

            <p>
              Your order has been placed successfully.
            </p>

            <button onClick={handleClose}>
              Close
            </button>

          </div>

        </div>
      )}

    </div>
  );
}