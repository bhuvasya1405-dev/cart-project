import { useDispatch } from "react-redux";

import { addToCart } from "../features/cartSlice";

import "./ProductCard.css";

export default function ProductCard({ item }) {

  const dispatch = useDispatch();

  const handleAddToCart = () => {

    dispatch(addToCart(item));

  };

  return (
    <div className="card">

      <div>
        <img
          src={item.img}
          alt={item.name}
        />
      </div>

      <div>
        <h2>{item.name}</h2>
      </div>

      <div>
        <p>Size : {item.size}</p>
      </div>

      <div>
        <p>Price : ${item.price}</p>
      </div>

      <button onClick={handleAddToCart}>
        Add to Cart
      </button>

    </div>
  );
}