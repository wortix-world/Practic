import { useEffect, useState } from "react";
import { getCategories } from "../api/categories";
import { useNavigate, useParams } from "react-router";
import { createProduct, getProduct, updateProduct } from "../api/products";
const fieldClass =
  "w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-emerald-800 focus:outline-none focus:ring-2 focus:ring-emerald-800/20";
const MAX_IMAGE_SIZE = 700 * 1024;

function AdminProductCreatePage() {
  const navigate = useNavigate();

  const { id } = useParams();
  const isEditMode = Boolean(id);
  const [loadingProduct, setLoadingProduct] = useState(isEditMode);

  const [categories, setCategories] = useState([]);
  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const [price, setPrice] = useState("");
  const [engineDisplacement, setEngineDisplacement] = useState("");
  const [quantity, setQuantity] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState("");
  const [loadingCategories, setLoadingCategories] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [validationErrors, setValidationErrors] = useState({});

  useEffect(() => {
  let isMounted = true;

  const loadFormData = async () => {
    try {
      const [categoriesData, product] = await Promise.all([
        getCategories(),
        id ? getProduct(id) : Promise.resolve(null),
      ]);

      if (!isMounted) return;

      setCategories(categoriesData);

      if (product) {
        setName(product.name ?? "");
        setCategory(product.category ?? "");
        setPrice(String(product.price ?? ""));
        setEngineDisplacement(String(product.engineDisplacement ?? ""));
        setQuantity(String(product.quantity ?? ""));
        setDescription(product.description ?? "");
        setImage(product.image ?? "/images/moto.jpg");
      }
    } catch (err) {
      if (isMounted) setError(err.message);
    } finally {
      if (isMounted) {
        setLoadingCategories(false);
        setLoadingProduct(false);
      }
    }
  };

  loadFormData();

  return () => {
    isMounted = false;
  };
}, [id]);

  const handleImageChange = (event) => {
    const file = event.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setError("Выберите файл изображения.");
      return;
    }

    if (file.size > MAX_IMAGE_SIZE) {
      setError("Размер изображения не должен превышать 700 КБ.");
      return;
    }

    const reader = new FileReader();

    reader.onload = () => {
      if (typeof reader.result !== "string") {
        setError("Не удалось прочитать изображение.");
        return;
      }

      setImage(reader.result);
      setError("");
    };

    reader.onerror = () => {
      setError("Не удалось загрузить изображение.");
    };

    reader.readAsDataURL(file);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setSuccess("");

    const errors = {};

    if (!name.trim()) errors.name = "Введите наименование товара.";
    if (!category) errors.category = "Выберите категорию.";

    if (!price || !Number.isFinite(Number(price)) || Number(price) <= 0) {
      errors.price = "Укажите стоимость больше нуля.";
    }

    if (
      engineDisplacement === "" ||
      !Number.isFinite(Number(engineDisplacement)) ||
      !Number.isInteger(Number(engineDisplacement) * 10) ||
      Number(engineDisplacement) < 0
    ) {
      errors.engineDisplacement =
        "Укажите объём в см³; для электромотоциклов введите 0.";
    }

    if (
      quantity === "" ||
      !Number.isInteger(Number(quantity)) ||
      Number(quantity) < 0
    ) {
      errors.quantity = "Укажите целое количество не меньше нуля";
    }

    setValidationErrors(errors);

    if (Object.keys(errors).length > 0) return;
    setSaving(true);

    try {
      const productData = {
        name: name.trim(),
        category,
        price: Number(price),
        engineDisplacement: Number(engineDisplacement),
        quantity: Number(quantity),
        description: description.trim(),
        image: image || "/images/moto.jpg",
      };

      if (isEditMode) {
        await updateProduct(id, productData);
        navigate("/admin/products");
        return;
      }

      await createProduct(productData);

      setSuccess("Товар добавлен.");
      setName("");
      setCategory("");
      setPrice("");
      setEngineDisplacement("");
      setQuantity("");
      setDescription("");
      setImage("");
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <section className="max-w-3xl">
      <h1 className="mb-6 text-2xl font-semibold">
        {isEditMode ? "Редактирование товара" : "Добавление товара"}
      </h1>

      {loadingProduct && <p className="mb-4">Загрузка товара...</p>}

      {error && <p className="mb-4 text-sm text-red-700">{error}</p>}
      {success && <p className="mb-4 text-sm text-emerald-800">{success}</p>}

      <form
        onSubmit={handleSubmit}
        noValidate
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
          {validationErrors.name && (
            <p className="mt-1 text-sm text-red-700">{validationErrors.name}</p>
          )}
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
              {loadingCategories
                ? "Загрузка категорий..."
                : "Выберите категорию"}
            </option>
            {categories.map((item) => (
              <option key={item.id} value={item.name}>
                {item.name}
              </option>
            ))}
          </select>

          {validationErrors.category && (
            <p className="mt-1 text-sm text-red-700">
              {validationErrors.category}
            </p>
          )}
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
          {validationErrors.price && (
            <p className="mt-1 text-sm text-red-700">
              {validationErrors.price}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="product-engine-displacement"
            className="mb-2 block text-sm font-medium"
          >
            Объём двигателя (см³)
          </label>
          <input
            id="product-engine-displacement"
            type="number"
            min="0"
            step="0.1"
            value={engineDisplacement}
            onChange={(event) => setEngineDisplacement(event.target.value)}
            className={fieldClass}
            required
          />
          <p className="mt-1 text-xs text-gray-500">
            Для электромотоциклов укажите 0.
          </p>
          {validationErrors.engineDisplacement && (
            <p className="mt-1 text-sm text-red-700">
              {validationErrors.engineDisplacement}
            </p>
          )}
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
          {validationErrors.quantity && (
            <p className="mt-1 text-sm text-red-700">
              {validationErrors.quantity}
            </p>
          )}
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

        <div>
          <label
            htmlFor="product-image"
            className="mb-2 block text-sm font-medium text-gray-700"
          >
            Изображение товара
          </label>

          <input
            id="product-image"
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            className="block w-full cursor-pointer rounded-lg border border-gray-300 bg-white text-sm text-gray-700
      file:mr-4 file:rounded-l-lg file:border-0 file:bg-emerald-800
      file:px-4 file:py-2 file:font-medium file:text-white
      hover:file:bg-emerald-900"
          />
          <p className="mt-1 text-xs text-gray-500">
            Максимальный размер файла — 700 КБ.
          </p>

          <div className="mt-4 flex min-h-48 items-center justify-center overflow-hidden rounded-xl border border-dashed border-gray-300 bg-gray-50 p-3">
            <img
              src={image || "/images/moto.jpg"}
              alt="Предварительный просмотр товара"
              className="max-h-64 w-full rounded-lg object-contain"
            />
          </div>
        </div>

        <div className="flex gap-3">
          <button
            type="submit"
            disabled={saving || loadingCategories || loadingProduct}
            className="rounded-lg bg-emerald-800 px-4 py-2 text-sm font-medium text-white disabled:opacity-50"
          >
            {saving
              ? "Сохранение..."
              : isEditMode
                ? "Сохранить изменения"
                : "Добавить товар"}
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
