import { Link } from "react-router";
import { useCart } from "../context/CartContext";

function CartPage() {
  const { items, error, removeItem } = useCart();
  const total = items.reduce(
    (sum, item) => sum + Number(item.price) * item.quantity,
    0,
  );

  return (
    <section className="mx-auto max-w-6xl px-6 py-10">
      <h1 className="text-3xl font-semibold">Корзина</h1>

      {error && (
        <p role="alert" className="mt-4 text-sm text-red-700">
          {error}
        </p>
      )}

      {items.length === 0 ? (
        <div className="mt-6">
          <p className="text-gray-600">В корзине пока нет товаров.</p>
          <Link
            to="/products"
            className="mt-4 inline-block text-emerald-900 underline"
          >
            Перейти в каталог
          </Link>
        </div>
      ) : (
        <div className="mt-6">
          <ul className="divide-y divide-gray-200">
            {items.map((item) => (
              <li
                key={item.id}
                className="flex flex-col gap-4 py-5 sm:flex-row sm:items-center"
              >
                <img
                  src={item.image || "/images/moto.jpg"}
                  alt={item.name}
                  className="h-24 w-32 rounded-lg object-cover"
                />
                <div className="flex-1">
                  <Link
                    to={`/products/${item.id}`}
                    className="font-medium hover:text-emerald-900"
                  >
                    {item.name}
                  </Link>
                  <p className="mt-1 text-sm text-gray-600">
                    {Number(item.price).toLocaleString("ru-RU")} $ ×{" "}
                    {item.quantity}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => removeItem(item.id)}
                  className="self-start text-sm text-red-700 hover:underline sm:self-auto"
                >
                  Удалить
                </button>
              </li>
            ))}
          </ul>

          <p className="mt-6 text-right text-xl font-semibold">
            Итого: {total.toLocaleString("ru-RU")} $
          </p>
        </div>
      )}
    </section>
  );
}

export default CartPage;
