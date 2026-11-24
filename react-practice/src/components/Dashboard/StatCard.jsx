const accentStyles = {
    emerald: "bg-emerald-50 text-emerald-800",
    blue: "bg-blue-50 text-blue-700",
    amber: "bg-amber-50 text-amber-700",
    violet: "bg-violet-50 text-violet-700",
};

function StatCard({ title, value, hint, accent = "emerald" }) {
    return (
        <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
            <p className="text-sm text-gray-500">{title}</p>

            <div
                className={`mt-3 inline-flex rounded-lg px-3 py-2 text-3xl font-semibold ${accentStyles[accent]}`}
            >
                {value}
            </div>

            {hint && (
                <p className="mt-2 text-xs text-gray-500">
                    {hint}
                </p>
            )}
        </div>
    );
}

export default StatCard;