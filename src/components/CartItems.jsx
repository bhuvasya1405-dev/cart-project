import { useDispatch } from "react-redux";

import {
  increment,
  decrement,
  removeFromCart,
} from "../features/cartSlice";

import "./CartItems.css";

export default function CartItems({ item }) {

  const dispatch = useDispatch();

  return (
    <div className="cart-card">

      <div>
        <img
          className="card-details"
          src={item.img}
          alt={item.name}
        />
      </div>

      <div>
        <i
          className="bx bx-trash"
          onClick={() =>
            dispatch(removeFromCart(item.id))
          }
        ></i>
      </div>

      <div className="cart-text">
        <p>Item: {item.name}</p>
        <p>Size: {item.size}</p>
        <p>Price: ${item.price}</p>
      </div>

      <div className="qty-box">
        <i
          className="bx bx-minus"
          onClick={() =>
            dispatch(decrement(item.id))
          }
        ></i>

        <span>qty: {item.quantity}</span>

        <i
          className="bx bx-plus"
          onClick={() =>
            dispatch(increment(item.id))
          }
        ></i>

      </div>

    </div>
  );
}