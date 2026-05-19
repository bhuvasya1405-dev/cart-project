import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "../../features/cartSlice";
import { addToWishlist, removeFromWishlist } from "../../features/wishlistSlice";
import { useNavigate } from "react-router-dom";

import "../../styles/ProductCard.css";

export default function ProductCard({ item, fromWishlist = false }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const wishlistItems = useSelector((state) => state.wishlist.items);

  const isWishlisted = wishlistItems.some(
    (p) => p.id === item.id
  );

  const handleCardClick = () => {
    navigate("/product-details", { state: item });
  };

  const toggleWishlist = (e) => {
    e.stopPropagation();

    if (isWishlisted) {
      dispatch(removeFromWishlist(item.id));
    } else {
      dispatch(addToWishlist(item));
    }
  };

  const handleAddToCart = (e) => {
    e.stopPropagation();

    dispatch(addToCart(item));

    if (fromWishlist) {
      dispatch(removeFromWishlist(item.id));
    }
  };

  return (
    <div className="card" onClick={handleCardClick}>

      <div className="img-box">
        <img src={item.img} alt={item.name} />

        <i  className={`bx bx-heart wishlist-icon ${isWishlisted ? "filled" : ""}`}
             onClick={toggleWishlist}/>
               

      </div>

      <h2>{item.name}</h2>

      {item.size && <p>Size: {item.size}</p>}

      <p>Price: ₹{item.price}</p>

      <button className="cart-btn" onClick={handleAddToCart}>
        <i className="bx bx-cart"></i>
        {fromWishlist ? "Move to Cart" : "Add to Cart"}
      </button>

    </div>
  );
}