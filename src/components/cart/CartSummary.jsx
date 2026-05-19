import { useSelector } from "react-redux";

import "../../styles/CartSummary.css";

export default function CartSummary() {

  const cartItems = useSelector(
    (state) => state.cart.cartItems
  );

  const totalItems = cartItems.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  const subTotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const discount = subTotal * 0.1;

  const deliveryFee = 15;

  const total = subTotal - discount + deliveryFee;

  return (
    <div className="summary">

      <h1>Order Summary</h1>

      <div className="summary-content">
          <p>Subtotal : ${subTotal}</p>
          <p>Total Items : {totalItems}</p>
          <p>Discount : ${discount}</p>
          <p>Delivery Fee : ${deliveryFee}</p>
      </div>

      <div>
        <p>
          <b>Total : ${total}</b>
        </p>
      </div>

    </div>
  );
}