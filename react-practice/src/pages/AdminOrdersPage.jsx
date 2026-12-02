import { useEffect, useState } from "react";
import {
    deleteOrder,
    getOrders,
    updateOrderStatus,
} from "../api/orders";
import AdminPageHeader from "../components/Admin/AdminPageHeader";

const statusLabels = {
    pending: "Ожидает",
    processing: "В обработке",
    completed: "Выполнен",
    cancelled: "Отменён",
};

const statusStyles = {
    pending: "bg-amber-100 text-amber-800",
    processing: "bg-blue-100 text-blue-800",
    completed: "bg-emerald-100 text-emerald-800",
    cancelled: "bg-red-100 text-red-800",
};

const formatPrice = (value) =>
    `${Math.round(value).toLocaleString("ru-RU")} $`;

function AdminOrdersPage() {
    const [orders, setOrders] = useState([]);
    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("all");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        getOrders()
            .then(setOrders)
            .catch((err) => setError(err.message))
            .finally(() => setLoading(false));
    }, []);

    const changeStatus = async (orderId, status) => {
        try {
            const updatedOrder = await updateOrderStatus(orderId, status);

            setOrders((current) =>
                current.map((order) =>
                    order.id === orderId ? updatedOrder : order
                )
            );
        } catch (err) {
            setError(err.message);
        }
    };

    const removeOrder = async (orderId) => {
        if (!window.confirm("Удалить этот заказ?")) return;

        try {
            await deleteOrder(orderId);
            setOrders((current) =>
                current.filter((order) => order.id !== orderId)
            );
        } catch (err) {
            setError(err.message);
        }
    };

    const filteredOrders = orders.filter((order) => {
        const text = `${order.id} ${order.customer || ""} ${order.email || ""}`
            .toLowerCase();

        const matchesSearch = text.includes(search.toLowerCase());
        const matchesStatus =
            statusFilter === "all" || order.status === statusFilter;

        return matchesSearch && matchesStatus;
    });

    const totalRevenue = orders.reduce(
        (sum, order) => sum + Number(order.total || 0),
        0
    );

    return (
        <section>
            <AdminPageHeader title="Управление заказами" />

            {error && (
                <p className="mb-4 text-sm text-red-700">{error}</p>
            )}

            <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div className="rounded-xl border border-gray-200 bg-white p-5">
                    <p className="text-sm text-gray-500">Всего заказов</p>
                    <p className="mt-2 text-2xl font-bold">{orders.length}</p>
                </div>

                <div className="rounded-xl border border-gray-200 bg-white p-5">
                    <p className="text-sm text-gray-500">Выручка</p>
                    <p className="mt-2 text-2xl font-bold">
                        {formatPrice(totalRevenue)}
                    </p>
                </div>

                <div className="rounded-xl border border-gray-200 bg-white p-5">
                    <p className="text-sm text-gray-500">Средний чек</p>
                    <p className="mt-2 text-2xl font-bold">
                        {formatPrice(
                            orders.length ? totalRevenue / orders.length : 0
                        )}
                    </p>
                </div>
            </div>

            <div className="mb-4 flex flex-col gap-3 sm:flex-row">
                <input
                    type="search"
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                    placeholder="Поиск по номеру, клиенту или email"
                    className="w-full rounded-lg border border-gray-300 px-4 py-2 sm:max-w-md"
                />

                <select
                    value={statusFilter}
                    onChange={(event) => setStatusFilter(event.target.value)}
                    className="rounded-lg border border-gray-300 px-4 py-2"
                >
                    <option value="all">Все статусы</option>
                    <option value="pending">Ожидает</option>
                    <option value="processing">В обработке</option>
                    <option value="completed">Выполнен</option>
                    <option value="cancelled">Отменён</option>
                </select>
            </div>

            {loading ? (
                <p>Загрузка заказов...</p>
            ) : (
                <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white">
                    <table className="w-full text-left text-sm">
                        <thead className="bg-gray-50 text-gray-500">
                            <tr>
                                <th className="px-5 py-3">№</th>
                                <th className="px-5 py-3">Клиент</th>
                                <th className="px-5 py-3">Дата</th>
                                <th className="px-5 py-3">Товаров</th>
                                <th className="px-5 py-3">Сумма</th>
                                <th className="px-5 py-3">Статус</th>
                                <th className="px-5 py-3">Действия</th>
                            </tr>
                        </thead>

                        <tbody>
                            {filteredOrders.map((order) => (
                                <tr
                                    key={order.id}
                                    className="border-t border-gray-100"
                                >
                                    <td className="px-5 py-4 font-semibold">
                                        #{order.id}
                                    </td>

                                    <td className="px-5 py-4">
                                        <div className="font-medium">
                                            {order.customer || "-"}
                                        </div>
                                        {order.email && (
                                            <div className="mt-1 text-xs text-gray-500">
                                                {order.email}
                                            </div>
                                        )}
                                    </td>

                                    <td className="px-5 py-4">
                                        {order.createdAt
                                            ? new Date(order.createdAt)
                                                .toLocaleDateString("ru-RU")
                                            : "-"}
                                    </td>

                                    <td className="px-5 py-4">
                                        {order.items || 0}
                                    </td>

                                    <td className="px-5 py-4 font-semibold">
                                        {formatPrice(order.total)}
                                    </td>

                                    <td className="px-5 py-4">
                                        <select
                                            value={order.status || ""}
                                            onChange={(event) =>
                                                changeStatus(
                                                    order.id,
                                                    event.target.value
                                                )
                                            }
                                            className={`rounded-full px-3 py-1 text-xs font-semibold ${
                                                statusStyles[order.status] ||
                                                "bg-gray-100 text-gray-700"
                                            }`}
                                        >
                                            {Object.entries(statusLabels).map(
                                                ([value, label]) => (
                                                    <option key={value} value={value}>
                                                        {label}
                                                    </option>
                                                )
                                            )}
                                        </select>
                                    </td>

                                    <td className="px-5 py-4">
                                        <button
                                            type="button"
                                            onClick={() => removeOrder(order.id)}
                                            className="text-red-600 hover:text-red-800"
                                        >
                                            Удалить
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>

                    {filteredOrders.length === 0 && (
                        <p className="p-5 text-sm text-gray-500">
                            Заказы не найдены.
                        </p>
                    )}
                </div>
            )}
        </section>
    );
}

export default AdminOrdersPage;