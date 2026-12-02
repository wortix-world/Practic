import { useEffect, useState } from "react";
import { getProducts } from "../../api/products";
import ProductCard from "../Product/ProductCard";

function PopularProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let isActive = true;

    getProducts()
      .then((data) => {
        if (isActive) {
          setProducts(data.slice(0, 4));
        }
      })
      .catch((requestError) => {
        if (isActive) {
          setError(requestError.message);
        }
      })
      .finally(() => {
        if (isActive) {
          setLoading(false);
        }
      });

    return () => {
      isActive = false;
    };
  }, []);

  return (
    <section className="px-6 py-12">
      <div className="mx-auto max-w-6xl">
        <h2 className="mb-6 text-3xl font-semibold">Популярные товары</h2>
        {loading ? (
          <p>Загрузка товаров...</p>
        ) : error ? (
          <p role="alert" className="text-red-700">{error}</p>
        ) : (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export default PopularProducts;
