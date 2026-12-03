import { Link } from "react-router"; // вынесли таблицу товаров и кнопок действий 

function ProductTable({ products, deletingId, onDelete }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[760px] text-left text-sm">
        <thead className="border-b border-gray-200 text-gray-500">
          <tr>
            <th className="px-3 py-2 font-medium">Товар</th>
            <th className="px-3 py-2 font-medium">Категория</th>
            <th className="px-3 py-2 font-medium">Кубатура</th>
            <th className="px-3 py-2 font-medium">Стоимость</th>
            <th className="px-3 py-2 font-medium">Количество</th>
            <th className="px-3 py-2 text-right font-medium">Действия</th>
          </tr>
        </thead>
        <tbody>
          {products.map((product) => (
            <tr key={product.id} className="border-b border-gray-100">
              <td className="px-3 py-3 font-medium">{product.name}</td>
              <td className="px-3 py-3 text-gray-600">
                {product.category || "—"}
              </td>
              <td className="px-3 py-3">
                {product.engineDisplacement === 0
                  ? "Электро"
                  : product.engineDisplacement
                    ? `${Number(product.engineDisplacement).toLocaleString("ru-RU")} см³`
                    : "—"}
              </td>
              <td className="px-3 py-3">
                {Number(product.price || 0).toLocaleString("ru-RU")} $
              </td>
              <td className="px-3 py-3">{product.quantity ?? "—"}</td>
              <td className="px-3 py-3">
                <div className="flex items-center justify-end gap-3">
                  <Link
                    to={`/admin/products/${product.id}/edit`}
                    className="font-medium text-emerald-800 hover:underline"
                  >
                    Редактировать
                  </Link>
                  <button
                    type="button"
                    onClick={() => onDelete(product)}
                    disabled={deletingId === product.id}
                    className="font-medium text-red-600 hover:text-red-800 disabled:opacity-50"
                  >
                    {deletingId === product.id ? "Удаление..." : "Удалить"}
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ProductTable;
