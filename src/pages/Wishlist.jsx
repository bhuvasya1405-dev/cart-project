import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import ProductCard from "../components/products/ProductCard";
import "../styles/wishlist.css";

export default function Wishlist() {
  const wishlistItems = useSelector(
    (state) => state.wishlist.items
  );

  const navigate = useNavigate();

  return (
    <div clasName= "wishlist-page">

      <div className="wishlist-header">
        <button className="back-btn" onClick={() => navigate(-1)}>
          <i className="bx bx-arrow-back"></i> Back
        </button>

        <h2>My Wishlist</h2>
      </div>

      <div className="product-grid">
        {wishlistItems.length === 0 ? (
          <h2>No items in wishlist</h2>
        ) : (
          wishlistItems.map((item) => (
            <ProductCard
              key={item.id}
              item={item}
              fromWishlist={true}
            />
          ))
        )}
      </div>

    </div>
  );
}