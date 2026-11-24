import { useState } from "react";

const BASE_URL = "https://jsonplaceholder.typicode.com/posts";
const HEADERS = { "Content-Type": "application/json; charset=UTF-8" };

const requests = [
    {
        method: "GET",
        url: `${BASE_URL}?_limit=3`,
        options: {},
    },
    {
        method: "POST",
        url: BASE_URL,
        options: {
            method: "POST",
            headers: HEADERS,
            body: JSON.stringify({ title: "Тестовая категория", body: "Описание", userId: 1 }),
        },
    },
    {
        method: "PUT",
        url: `${BASE_URL}/1`,
        options: {
            method: "PUT",
            headers: HEADERS,
            body: JSON.stringify({ id: 1, title: "Новое название", body: "Новое описание", userId: 1 }),
        },
    },
    {
        method: "PATCH",
        url: `${BASE_URL}/1`,
        options: {
            method: "PATCH",
            headers: HEADERS,
            body: JSON.stringify({ title: "Только название" }),
        },
    },
    {
        method: "DELETE",
        url: `${BASE_URL}/1`,
        options: { method: "DELETE" },
    },
];

function ApiTest() {
    const [result, setResult] = useState(null);
    const [loading, setLoading] = useState(false);

    const run = async (request) => {
        setLoading(true);
        setResult(null);

        try {
            const response = await fetch(request.url, request.options);
            const data = await response.json();
            setResult({
                method: request.method,
                url: request.url,
                status: response.status,
                data,
            });
        } catch (err) {
            setResult({
                method: request.method,
                url: request.url,
                error: err.message,
            });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="mb-6 rounded-xl border border-gray-200 bg-gray-50 p-4">
            <h2 className="mb-3 text-lg font-semibold">Учебные запросы к JSONPlaceholder</h2>

            <div className="mb-3 flex flex-wrap gap-3">
                {requests.map((request) => (
                    <button
                        key={request.method}
                        type="button"
                        disabled={loading}
                        onClick={() => run(request)}
                        className="rounded-lg bg-emerald-800 px-4 py-2 text-sm font-medium text-white disabled:opacity-50"
                    >
                        {request.method}
                    </button>
                ))}
            </div>

            {loading && <p className="text-sm text-gray-600">Выполняется запрос...</p>}

            {result && (
                <div className="text-sm">
                    <p className="mb-2 font-medium">
                        {result.method} {result.url}
                        {result.status && ` — статус ${result.status}`}
                    </p>
                    <pre className="max-h-64 overflow-auto rounded-lg border border-gray-200 bg-white p-3 text-xs">
                        {result.error
                            ? `Ошибка: ${result.error}`
                            : JSON.stringify(result.data, null, 2)}
                    </pre>
                </div>
            )}
        </div>
    );
}

export default ApiTest;