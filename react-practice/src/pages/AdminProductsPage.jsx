import { useEffect, useState } from "react";
import { Link } from "react-router";
import { deleteProduct, getProducts } from "../api/products";
import AdminPageHeader from "../components/Admin/AdminPageHeader";
import ProductTable from "../components/AdminProducts/ProductTable";
import DualRangeSlider from "../components/DualRangeSlider";

function AdminProductsPage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deletingId, setDeletingId] = useState(null);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [minDisplacement, setMinDisplacement] = useState("");
  const [maxDisplacement, setMaxDisplacement] = useState("");

  useEffect(() => {
    getProducts()
      .then(setProducts)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  const categories = [...new Set(products.map((product) => product.category).filter(Boolean))]
    .sort((a, b) => a.localeCompare(b, "ru"));
  const prices = products
    .map((product) => Number(product.price))
    .filter(Number.isFinite);
  const displacements = products
    .map((product) => Number(product.engineDisplacement))
    .filter((value) => Number.isFinite(value) && value > 0);
  const priceMin = prices.length ? Math.min(...prices) : 0;
  const priceMax = prices.length ? Math.max(...prices) : 0;
  const displacementMin = displacements.length
    ? Math.min(...displacements)
    : 0;
  const displacementMax = displacements.length
    ? Math.max(...displacements)
    : 0;
  const normalizedSearch = search.trim().toLowerCase();
  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name.toLowerCase().includes(normalizedSearch);
    const matchesCategory =
      !categoryFilter || product.category === categoryFilter;
    const matchesMinPrice =
      minPrice === "" || Number(product.price) >= Number(minPrice);
    const matchesMaxPrice =
      maxPrice === "" || Number(product.price) <= Number(maxPrice);
    const hasDisplacementFilter =
      minDisplacement !== "" || maxDisplacement !== "";
    const displacement = Number(product.engineDisplacement);
    const matchesDisplacement =
      !hasDisplacementFilter ||
      (Number.isFinite(displacement) &&
        displacement > 0 &&
        (minDisplacement === "" ||
          displacement >= Number(minDisplacement)) &&
        (maxDisplacement === "" ||
          displacement <= Number(maxDisplacement)));

    return (
      matchesSearch &&
      matchesCategory &&
      matchesMinPrice &&
      matchesMaxPrice &&
      matchesDisplacement
    );
  });

  const handleDelete = async (product) => {
    if (!window.confirm(`Удалить товар «${product.name}»?`)) return;

    setError("");
    setDeletingId(product.id);

    try {
      await deleteProduct(product.id);
      setProducts((current) =>
        current.filter((item) => item.id !== product.id)
      );
    } catch (err) {
      setError(err.message);
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <section>
      <AdminPageHeader title="Управление товарами">
        <Link
          to="/admin/products/new"
          className="rounded-lg bg-emerald-800 px-4 py-2 text-sm font-medium text-white"
        >
          + Добавить товар
        </Link>
      </AdminPageHeader>

      {error && <p className="mb-4 text-sm text-red-700">{error}</p>}

      {loading ? (
        <p>Загрузка товаров...</p>
      ) : products.length === 0 ? (
        <p className="py-8 text-center text-gray-500">Товаров пока нет.</p>
      ) : (
        <>
          <div className="mb-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Поиск по названию"
              aria-label="Поиск товаров по названию"
              className="rounded-lg border border-gray-300 px-3 py-2 text-sm"
            />
            <select
              value={categoryFilter}
              onChange={(event) => setCategoryFilter(event.target.value)}
              aria-label="Фильтр товаров по категории"
              className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm"
            >
              <option value="">Все категории</option>
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
            <DualRangeSlider
              id="admin-price"
              label="Цена"
              min={priceMin}
              max={priceMax}
              step="1"
              lowerValue={minPrice}
              upperValue={maxPrice}
              onLowerChange={setMinPrice}
              onUpperChange={setMaxPrice}
              unit="$"
            />
            <DualRangeSlider
              id="admin-displacement"
              label="Кубатура"
              min={displacementMin}
              max={displacementMax}
              step="0.1"
              lowerValue={minDisplacement}
              upperValue={maxDisplacement}
              onLowerChange={setMinDisplacement}
              onUpperChange={setMaxDisplacement}
              unit="см³"
            />
          </div>
          <p className="mb-3 text-sm text-gray-600">
            Найдено товаров: {filteredProducts.length}
          </p>
          {filteredProducts.length === 0 ? (
            <p className="py-8 text-center text-gray-500">
              По заданным фильтрам товары не найдены.
            </p>
          ) : (
            <ProductTable
              products={filteredProducts}
              deletingId={deletingId}
              onDelete={handleDelete}
            />
          )}
        </>
      )}
    </section>
  );
}

export default AdminProductsPage;