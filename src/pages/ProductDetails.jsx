import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getProductById } from "../data/products";
import Loading from "../components/Loading";
import { useCart } from "../context/CartContext";

export default function ProductDetails() {
  const { addToCart, cartItems } = useCart();
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const foundProduct = getProductById(id);
    if (!foundProduct) {
      navigate("/");
      return;
    }
    setProduct(foundProduct);
  }, [id, navigate]);

  if (!product) {
    return <Loading />;
  }

  const productInCart = cartItems.find((item) => item.id === product.id);
  const QuantityProductLabel = productInCart
    ? `(${productInCart.quantity})`
    : "";

  return (
    <div className="page">
      <div className="container">
        <div className="product-detail">
          <div className="product-detail-image">
            <img src={product.image} alt={product.name} />
          </div>
          <div className="product-detail-content">
            <h1 className="product-name">{product.name}</h1>
            <p className="product-price">{product.price}</p>
            <p className="product-description">{product.description}</p>
            <button
              className="btn-add-to-cart"
              onClick={() => addToCart(product.id)}
            >
              Add to Cart {QuantityProductLabel}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
