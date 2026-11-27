import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { getCategories } from "../api/categories";
import { createProduct } from "../api/products";

const fieldClass =
  "w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-emerald-800 focus:outline-none focus:ring-2 focus:ring-emerald-800/20";

function AdminProductCreatePage() {
  const navigate = useNavigate();

  const [categories, setCategories] = useState([]);
  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const [price, setPrice] = useState("");
  const [quantity, setQuantity] = useState("");
  const [description, setDescription] = useState("");
  const [loadingCategories, setLoadingCategories] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    getCategories()
      .then(setCategories)
      .catch((err) => setError(err.message))
      .finally(() => setLoadingCategories(false));
  }, []);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setSuccess("");
    setSaving(true);

    try {
      await createProduct({
        name: name.trim(),
        category,
        price: Number(price),
        quantity: Number(quantity),
        description: description.trim(),
        image: "/images/moto.jpg",
      });

      setSuccess("Товар добавлен.");
      setName("");
      setCategory("");
      setPrice("");
      setQuantity("");
      setDescription("");
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <section className="max-w-3xl">
      <h1 className="mb-6 text-2xl font-semibold">Добавление товара</h1>

      {error && <p className="mb-4 text-sm text-red-700">{error}</p>}
      {success && <p className="mb-4 text-sm text-emerald-800">{success}</p>}

      <form
        onSubmit={handleSubmit}
        className="space-y-5 rounded-xl border border-gray-200 bg-white p-5"
      >
        <div>
          <label
            htmlFor="product-name"
            className="mb-2 block text-sm font-medium"
          >
            Наименование
          </label>
          <input
            id="product-name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            className={fieldClass}
            required
          />
        </div>

        <div>
          <label
            htmlFor="product-category"
            className="mb-2 block text-sm font-medium"
          >
            Категория
          </label>
          <select
            id="product-category"
            value={category}
            onChange={(event) => setCategory(event.target.value)}
            className={fieldClass}
            required
            disabled={loadingCategories}
          >
            <option value="">
              {loadingCategories ? "Загрузка категорий..." : "Выберите категорию"}
            </option>
            {categories.map((item) => (
              <option key={item.id} value={item.name}>
                {item.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="product-price"
            className="mb-2 block text-sm font-medium"
          >
            Стоимость
          </label>
          <input
            id="product-price"
            type="number"
            min="0.01"
            step="0.01"
            value={price}
            onChange={(event) => setPrice(event.target.value)}
            className={fieldClass}
            required
          />
        </div>

        <div>
          <label
            htmlFor="product-quantity"
            className="mb-2 block text-sm font-medium"
          >
            Количество
          </label>
          <input
            id="product-quantity"
            type="number"
            min="0"
            step="1"
            value={quantity}
            onChange={(event) => setQuantity(event.target.value)}
            className={fieldClass}
            required
          />
        </div>

        <div>
          <label
            htmlFor="product-description"
            className="mb-2 block text-sm font-medium"
          >
            Описание
          </label>
          <textarea
            id="product-description"
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            className={fieldClass}
            rows="4"
          />
        </div>

        <div className="flex gap-3">
          <button
            type="submit"
            disabled={saving || loadingCategories}
            className="rounded-lg bg-emerald-800 px-4 py-2 text-sm font-medium text-white disabled:opacity-50"
          >
            {saving ? "Сохранение..." : "Добавить товар"}
          </button>

          <button
            type="button"
            onClick={() => navigate("/admin/products")}
            className="rounded-lg border border-gray-300 px-4 py-2 text-sm"
          >
            Назад
          </button>
        </div>
      </form>
    </section>
  );
}

export default AdminProductCreatePage;
