import ProductCard from "../components/ProductCard";
import { Link } from "react-router-dom";

function ProductsPage({ products, addToCart }) {
  return (
    <main className="products-page">
      <h1>Our Products</h1>

      <div className="products-grid">
        {products.map((product) => (
          <div key={product.id}>
            <ProductCard
              product={product}
              onAddToCart={addToCart}
            />

            <Link to={`/products/${product.id}`}>
              View Details
            </Link>
          </div>
        ))}
      </div>
    </main>
  );
}

export default ProductsPage;