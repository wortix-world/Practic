import { useEffect, useState } from "react";
import { Link } from "react-router";
import { deleteProduct, getProducts } from "../api/products";
import AdminPageHeader from "../components/Admin/AdminPageHeader";
import ProductTable from "../components/AdminProducts/ProductTable";

function AdminProductsPage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deletingId, setDeletingId] = useState(null);

  useEffect(() => {
    getProducts()
      .then(setProducts)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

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
        <ProductTable
          products={products}
          deletingId={deletingId}
          onDelete={handleDelete}
        />
      )}
    </section>
  );
}

export default AdminProductsPage;