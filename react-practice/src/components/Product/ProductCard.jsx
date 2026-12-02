import { Link, useNavigate } from "react-router";
import { useCart } from "../../context/CartContext";

function ProductCard({ product }) {
  const navigate = useNavigate();
  const { addItem } = useCart();
  const href = `/products/${product.id}`;
  const price = `${Number(product.price).toLocaleString("ru-RU")} $`;

  const handleAddToCart = () => {
    addItem(product);
    navigate("/cart");
  };

  return (
    <article className="group overflow-hidden rounded-xl border border-gray-200 text-gray-950">
      <Link to={href} aria-label={`Подробнее о ${product.name}`}>
        <div className="overflow-hidden">
          <img
            src={product.image || "/images/moto.jpg"}
            alt={product.name}
            className="aspect-[4/3] w-full object-cover transition-transform duration-300 group-hover:scale-110"
          />
        </div>
      </Link>

      <div className="p-4">
        <Link to={href} className="font-medium hover:text-emerald-900">
          {product.name}
        </Link>
        <p className="mt-2 font-semibold">{price}</p>

        <Link
          to={href}
          className="mt-3 block w-full rounded-lg bg-emerald-900 px-3 py-2 text-center text-sm text-white hover:bg-emerald-800"
        >
          Подробнее
        </Link>

        <button
          type="button"
          onClick={handleAddToCart}
          className="mt-2 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 hover:bg-gray-200"
        >
          В корзину
        </button>
      </div>
    </article>
  );
}

export default ProductCard;