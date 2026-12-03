import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import { getProduct } from "../api/products";
import { useCart } from "../context/CartContext";

function ProductDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addItem } = useCart();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let isActive = true;

    setLoading(true);
    setError("");
    setProduct(null);

    getProduct(id)
      .then((data) => {
        if (isActive) {
          setProduct(data);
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
  }, [id]);

  const handleAddToCart = () => {
    addItem(product);
    navigate("/cart");
  };

  if (loading) {
    return (
      <section className="mx-auto max-w-6xl px-6 py-10">
        <p>Загрузка информации о мотоцикле...</p>
      </section>
    );
  }

  if (error || !product) {
    return (
      <section className="mx-auto max-w-6xl px-6 py-10">
        <h1 className="text-2xl font-semibold">
          {error ? "Не удалось загрузить мотоцикл" : "Мотоцикл не найден"}
        </h1>
        {error && <p role="alert" className="mt-2 text-red-700">{error}</p>}
        <Link
          to="/products"
          className="mt-6 inline-block text-emerald-900 underline"
        >
          Вернуться в каталог
        </Link>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-6xl px-6 py-10">
      <Link to="/products" className="text-sm text-emerald-900 hover:underline">
        ← Вернуться в каталог
      </Link>

      <div className="mt-6 grid gap-8 md:grid-cols-2">
        <img
          src={product.image || "/images/moto.jpg"}
          alt={product.name}
          className="w-full rounded-2xl object-cover"
        />

        <div>
          <p className="text-sm text-gray-500">{product.category}</p>
          <h1 className="mt-2 text-3xl font-semibold">{product.name}</h1>
          <p className="mt-3 text-sm text-gray-600">
            Объём двигателя:{" "}
            {product.engineDisplacement === 0
              ? "электрический"
              : product.engineDisplacement
                ? `${Number(product.engineDisplacement).toLocaleString("ru-RU")} см³`
                : "не указан"}
          </p>
          <p className="mt-4 text-2xl font-semibold">
            {Number(product.price).toLocaleString("ru-RU")} $
          </p>

          <p className="mt-3 text-sm text-gray-600">
            {product.quantity > 0
              ? `В наличии: ${product.quantity} шт.`
              : "Нет в наличии"}
          </p>

          <h2 className="mt-8 text-xl font-semibold">Описание</h2>
          <p className="mt-3 whitespace-pre-line leading-7 text-gray-700">
            {product.description?.trim() ||
              "Подробное описание этой модели пока не добавлено."}
          </p>

          <button
            type="button"
            onClick={handleAddToCart}
            className="mt-6 rounded-lg bg-emerald-900 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-emerald-800"
          >
            В корзину
          </button>
        </div>
      </div>
    </section>
  );
}

export default ProductDetailsPage;
