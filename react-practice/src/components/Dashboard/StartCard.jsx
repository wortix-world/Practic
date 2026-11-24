function StatCard({ title, value, hint }) {
    return (
        <div className="rounded-xl border border-gray-200 bg-white p-5">
            <p className="text-sm text-gray-500">{title}</p>
            <p className="mt-2 text-3xl font-semibold text-emerald-800">{value}</p>
            {hint && <p className="mt-1 text-xs text-gray-500">{hint}</p>}
        </div>
    );
}

export default StatCard;