import { getProducts } from "../data/products";
import ProductCart from "../components/ProductCart";

export default function Home() {
  const products = getProducts();

  return (
    <div className="page">
      <div className="home-hero">
        <h1 className="home-title">Welcome to ShopHub</h1>
        <p className="home-subtitle">Your one-stop shop for all your needs</p>
      </div>
      <div className="container">
        <h2 className="page-title">Our Products</h2>
        <div className="products-grid">
          {products.map((product) => (
            <ProductCart product={product} key={product.id} />
          ))}
        </div>
      </div>
    </div>
  );
}
