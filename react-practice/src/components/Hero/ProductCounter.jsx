function ProductCounter({ count, error }) {
  return (
    <div className="absolute -bottom-4 left-5 rounded-xl border border-gray-200 bg-white px-4 py-3 shadow-sm">
      <p className="text-xs text-gray-500">
        Мотоциклов в наличии
      </p>
      {error ? (
        <p role="alert" className="mt-1 text-xs text-red-600">
          {error}
        </p>
      ) : (
        <span className="mt-1 block text-xl font-medium text-gray-900">
          {count === null ? "Загрузка..." : count.toLocaleString("ru-RU")}
        </span>
      )}
    </div>
  );
}

export default ProductCounter;
