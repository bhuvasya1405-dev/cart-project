import { useLocation, useNavigate } from "react-router-dom";
import "../styles/ProductDetails.css";

export default function ProductDetails() {
  const location = useLocation();
  const navigate = useNavigate();
  const product = location.state;

  if (!product) {
    return (
      <div className="no-product">
        <h2>No product found</h2>
        <button onClick={() => navigate("/")}>Go Back</button>
      </div>
    );
  }

  return (
    <div className="details-page">

      <button className="back-btn" onClick={() => navigate(-1)}>
        ← Back
      </button>

      <div className="details-container">

        <div className="image-section">
          <img src={product.img} alt={product.name} />
        </div>

        <div className="info-section">

          <h1>{product.name}</h1>

          {product.size && (
            <p className="size">Size: {product.size}</p>
          )}

          <p className="price">₹{product.price}</p>

          <p className="desc">
            Premium quality product with best material and comfortable design.
          </p>

          <button className="buy-btn"  onClick={() => navigate("/cart")}>
            Buy Now
          </button>

        </div>

      </div>

    </div>
  );
}