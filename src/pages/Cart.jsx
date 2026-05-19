import CartSummary from "../components/cart/CartSummary";
import CartItems from "../components/cart/CartItems";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { useState } from "react";
import "../styles/cart.css";

export default function Cart() {

  const navigate = useNavigate();

  const cartItems = useSelector(
    (state) => state.cart.cartItems
  );

  const [showPopup, setShowPopup] = useState(false);

  if (cartItems.length === 0) {
    return (
      <div style={{ textAlign: "center", marginTop: "50px" }}>
        <h1>Your cart is empty 
          <i className = " bx bx-cart"></i>
        </h1>

        <button onClick={() => navigate("/dashboard")}>
          Go to Dashboard
        </button>
      </div>
    );
  }

  const handleBuyNow = () => {
    setShowPopup(true);
  };

  const handleClose = () => {
      setShowPopup(false);
      navigate("/");
    };

  return (
    <div className = "cart-page">

      <div className = "cart-header">
         <button className= "back-btn" onClick = {() => navigate(-1)}>
          <i className = "bx bx-arrow-back"></i>
          Back
         </button>
          

      </div>

      <div>
        <h1>YOUR CART</h1>
      </div>

    <div className = "cart-layout">

      <div className = "cart-items-container">
        {cartItems.map((item) => (
          <CartItems key={item.id} item={item} />
        ))}
      </div>

      <div className = "summary-container">
        <CartSummary />

      <button
        className="buynow-btn"
        onClick={handleBuyNow}
      >
        BuyNow
      </button>
    </div>
   </div>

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