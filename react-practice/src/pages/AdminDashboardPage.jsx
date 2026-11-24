import { useEffect, useState } from "react";
import StatCard from "../components/Dashboard/StatCard";
import { getProducts } from "../api/products";
import { getCategories } from "../api/categories";

const formatPrice = (value) =>
    `${Math.round(value).toLocaleString("ru-RU")} $`;

const categoryColors = [
    "#047857",
    "#2563eb",
    "#d97706",
    "#7c3aed",
    "#dc2626",
    "#0891b2",
    "#db2777",
    "#65a30d",
];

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

    const total = products.length;
    const average = total
        ? products.reduce((sum, product) => sum + product.price, 0) / total
        : 0;

    const maxProduct = products.reduce(
        (max, product) =>
            !max || product.price > max.price ? product : max,
        null
    );

    const categoryStats = categories
        .map((category, index) => ({
            name: category.name,
            count: products.filter(
                (product) => product.category === category.name
            ).length,
            color: categoryColors[index % categoryColors.length],
        }))
        .sort((a, b) => b.count - a.count);

    const maxCategoryCount = Math.max(
        ...categoryStats.map((category) => category.count),
        1
    );

    let chartPosition = 0;
    const chartSegments = categoryStats
        .filter((category) => category.count > 0)
        .map((category) => {
            const segmentSize = (category.count / total) * 100;
            const start = chartPosition;
            chartPosition += segmentSize;

            return `${category.color} ${start}% ${chartPosition}%`;
        });
    const chartBackground = total
        ? `conic-gradient(${chartSegments.join(", ")})`
        : "#e5e7eb";

    return (
        <section>
            <h1 className="mb-6 text-2xl font-semibold">
                Панель администратора
            </h1>

            {error && (
                <p className="mb-4 text-sm text-red-700">{error}</p>
            )}

            {loading ? (
                <p>Загрузка статистики...</p>
            ) : (
                <>
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                        <StatCard
                            title="Товаров в каталоге"
                            value={total}
                            accent="emerald"
                        />

                        <StatCard
                            title="Категорий"
                            value={categories.length}
                            accent="blue"
                        />

                        <StatCard
                            title="Средняя цена"
                            value={formatPrice(average)}
                            accent="amber"
                        />

                        <StatCard
                            title="Самый дорогой товар"
                            value={
                                maxProduct
                                    ? formatPrice(maxProduct.price)
                                    : "—"
                            }
                            hint={maxProduct?.name}
                            accent="violet"
                        />
                    </div>

                    <div className="mt-6 grid grid-cols-1 gap-6 xl:grid-cols-2">
                        <div className="rounded-xl border border-gray-200 bg-white p-5">
                            <h2 className="mb-5 text-lg font-semibold">
                                Количество товаров по категориям
                            </h2>

                            <div className="space-y-4">
                                {categoryStats.map((category) => (
                                    <div key={category.name}>
                                        <div className="mb-1 flex justify-between text-sm">
                                            <span>{category.name}</span>
                                            <span className="font-semibold">
                                                {category.count}
                                            </span>
                                        </div>

                                        <div className="h-3 overflow-hidden rounded-full bg-gray-100">
                                            <div
                                                className="h-full rounded-full bg-emerald-700 transition-all"
                                                style={{
                                                    width: `${
                                                        (category.count /
                                                            maxCategoryCount) *
                                                        100
                                                    }%`,
                                                }}
                                            />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="rounded-xl border border-gray-200 bg-white p-5">
                            <h2 className="mb-5 text-lg font-semibold">
                                Распределение товаров
                            </h2>

                            <div className="flex flex-col items-center gap-6 sm:flex-row sm:justify-center">
                                <div
                                    className="h-52 w-52 rounded-full"
                                    style={{
                                        background: chartBackground,
                                    }}
                                >
                                    <div className="flex h-full items-center justify-center">
                                        <div className="flex h-28 w-28 items-center justify-center rounded-full bg-white text-center">
                                            <div>
                                                <div className="text-2xl font-bold">
                                                    {total}
                                                </div>
                                                <div className="text-xs text-gray-500">
                                                    товаров
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="space-y-3">
                                    {categoryStats.map((category) => (
                                        <div
                                            key={category.name}
                                            className="flex items-center gap-3 text-sm"
                                        >
                                            <span
                                                className="h-3 w-3 rounded-full"
                                                style={{ backgroundColor: category.color }}
                                            />
                                            <span>{category.name}</span>
                                            <span className="font-semibold">
                                                {category.count}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </>
            )}
        </section>
    );
}

export default AdminDashboardPage;