import { Link } from "react-router-dom";

function ProductCard({ product, addToCart }) {
  return (
    <div className="product-card">
      <img src={product.image} alt={product.name} className="product-image" />

      <div className="product-content">
        <div className="product-badges">
          <span className="rating-pill">⭐ {Number(product.rating || 0).toFixed(1)}</span>
          {product.isNewArrival && <span className="badge badge-new">New</span>}
          {product.isBestSeller && <span className="badge badge-bestseller">Best Seller</span>}
        </div>

        <h3>{product.name}</h3>
        <p>{product.description}</p>
        <h2>₹{product.price}</h2>
        <Link to={`/products/${product._id}`}>
  View Details
</Link>
        <button onClick={() => addToCart(product)}>Add To Cart</button>
      </div>
    </div>
  );
}

export default ProductCard;
