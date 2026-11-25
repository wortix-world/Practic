import { useEffect, useState } from "react";
import StatCard from "../components/Dashboard/StatCard";
import { getProducts } from "../api/products";
import { getCategories } from "../api/categories";
import { getOrders } from "../api/orders";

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
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        Promise.all([getProducts(), getCategories(), getOrders()])
            .then(([productsData, categoriesData, ordersData]) => {
                setProducts(productsData);
                setCategories(categoriesData);
                setOrders(ordersData);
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

        const recentOrders = [...orders]
        .sort(
            (a,b)=> 
                new Date(b.createdAt || b.date || 0) -
                new Date(a.createdAt || a.date || 0)
        )
        .slice(0, 5);

        const totalRevenue = orders.reduce(
            (sum, order) => sum + Number(order.total || 0),
            0
        ); 

        const averageOrder = orders.length
            ?totalRevenue / orders.length
            :0;

        const completedOrders = orders.filter(
            (order) => order.status === "completed"
        ).length;

        const activeOrders = orders.filter(
            (order) => 
                order.status === "pending" || 
            order.status === "processing"
        ).length;

        const statusStyles = {
         completed: "bg-emerald-100 text-emerald-800",
         pending: "bg-amber-100 text-amber-800",
         processing: "bg-blue-100 text-blue-800",
         cancelled: "bg-red-100 text-red-800",
        };
        
        const statusLabels = {
         completed: "Выполнен",
         pending: "Ожидает",
         processing: "В обработке",
         cancelled: "Отменён",
        };
        
        const formatOrderDate = (order) => { 
            const value = order.createdAt || order.date;

            if (!value) {
                return "-";
            }

            const date = new Date(value);

            if (Number.isNaN(date.getTime())) {
                return value;
            }

            return date.toLocaleDateString("ru-RU");
        };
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

                    <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
                        <StatCard
                            title="Выручка"
                            value={formatPrice(totalRevenue)}
                            accent="emerald"
                        />
                        
                        <StatCard
                            title="Средний чек"
                            value={formatPrice(averageOrder)}
                            accent="blue"
                        />

                        <StatCard
                          title="Заказов"
                          value={orders.length}
                          hint={`${completedOrders} выполнено · ${activeOrders} в работе`}
                          accent="amber"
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
                  <div className="mt-6 overflow-hidden rounded-xl border border-gray-200 bg-white">
                        <div className="border-b border-gray-200 px-5 py-4">
                            <h2 className="text-lg font-semibold">
                                Последние заказы
                            </h2>
                        </div>

                        {recentOrders.length === 0 ? (
                            <p className="p-5 text-sm text-gray-500">
                                Заказов пока нет.
                            </p>
                        ) : (
                            <div className="overflow-x-auto">
                                <table className="w-full text-left text-sm">
                                    <thead className="bg-gray-50 text-gray-500">
                                        <tr>
                                            <th className="px-5 py-3">№</th>
                                            <th className="px-5 py-3">Клиент</th>
                                            <th className="px-5 py-3">Дата</th>
                                            <th className="px-5 py-3">Товаров</th>
                                            <th className="px-5 py-3">Сумма</th>
                                            <th className="px-5 py-3">Статус</th>
                                        </tr>
                                    </thead>

                                    <tbody>
                                        {recentOrders.map((order) => (
                                            <tr
                                                key={order.id}
                                                className="border-t border-gray-100"
                                            >
                                                <td className="px-5 py-4 font-semibold">
                                                    #{order.id}
                                                </td>

                                                <td className="px-5 py-4">
                                                    <div className="font-medium">
                                                        {order.customer || "—"}
                                                    </div>

                                                    {order.email && (
                                                        <div className="mt-1 text-xs text-gray-500">
                                                            {order.email}
                                                        </div>
                                                    )}
                                                </td>

                                                <td className="px-5 py-4">
                                                    {formatOrderDate(order)}
                                                </td>

                                                <td className="px-5 py-4">
                                                    {order.items || 0}
                                                </td>

                                                <td className="px-5 py-4 font-semibold">
                                                    {formatPrice(order.total)}
                                                </td>

                                                <td className="px-5 py-4">
                                                    <span
                                                        className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
                                                            statusStyles[order.status] ||
                                                            "bg-gray-100 text-gray-700"
                                                        }`}
                                                    >
                                                        {statusLabels[order.status] ||
                                                            order.status ||
                                                            "Неизвестно"}
                                                    </span>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </div>
                </>
            )}
        </section>
    );
}

export default AdminDashboardPage;