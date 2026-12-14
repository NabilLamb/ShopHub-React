import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function ProductCart({ product }) {
  const { addToCart, cartItems } = useCart();
  const productInCart = cartItems.find((item) => item.id === product.id);
  const QuantityProductLabel = productInCart ? `(${productInCart.quantity})` : "";

  return (
    <div className="product-card">
      <img className="product-image" src={product.image} alt={product.name} />
      <h3 className="product-name">{product.name}</h3>
      <p className="product-description">{product.description}</p>
      <p className="product-price">${product.price.toFixed(2)}</p>
      <div className="product-actions">
        <Link className="btn-view-details" to={`/products/${product.id}`}>
          View Details
        </Link>
        <button
          className="btn-add-to-cart"
          onClick={() => addToCart(product.id)}
        >
          Add to Cart {QuantityProductLabel}
        </button>
      </div>
    </div>
  );
}
