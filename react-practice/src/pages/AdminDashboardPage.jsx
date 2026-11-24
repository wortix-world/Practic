import { useEffect, useState } from "react";
import StatCard from "../components/Dashboard/StatCard";
import { getProducts } from "../api/products";
import { getCategories } from "../api/categories";

const formatPrice = (value) => `${Math.round(value).toLocaleString("ru-RU")} $`;

function AdminDashboardPage() {
    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        Promise.all([getProducts(), getCategories()])
            .then(([productsData, categoriesData]) => {
                setProducts(productsData);
                setCategories(categoriesData);
            })
            .catch((err) => setError(err.message))
            .finally(() => setLoading(false));
    }, []);

    const prices = products.map((product) => product.price);
    const total = products.length;
    const average = total ? prices.reduce((sum, price) => sum + price, 0) / total : 0;
    const maxProduct = products.reduce(
        (max, product) => (!max || product.price > max.price ? product : max),
        null
    );

    return (
        <section>
            <h1 className="mb-6 text-2xl font-semibold">Панель администратора</h1>

            {error && <p className="mb-4 text-sm text-red-700">{error}</p>}

            {loading ? (
                <p>Загрузка статистики...</p>
            ) : (
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                    <StatCard title="Товаров в каталоге" value={total} />
                    <StatCard title="Категорий" value={categories.length} />
                    <StatCard title="Средняя цена" value={formatPrice(average)} />
                    <StatCard
                        title="Самый дорогой товар"
                        value={maxProduct ? formatPrice(maxProduct.price) : "—"}
                        hint={maxProduct?.name}
                    />
                </div>
            )}
        </section>
    );
}

export default AdminDashboardPage;