import CategoryActions from "./CategoryActions";

function CategoriesTable({categories, onEdit, onDelete}) {
    if (categories.length === 0) {
        return <p className="py-8 text-center text-gray-500">Категорий пока нет</p>;
    }

    return (
        <div className="overflow-x-auto">
            <table className="w-full min-w-[560px] text-sm">
                <thead className="border-b border-gray-200 text-gray-500">
                    <tr>
                        <th className="px-3 py-2 font-medium">ID</th>
                        <th className="px-3 py-2 font-medium">Название</th>
                        <th className="px-3 py-2 font-medium">Описание</th>
                        <th className="px-3 py-2 text-right font-medium">Действия</th>
                    </tr>
                </thead>
                <tbody>
                    {categories.map((category) =>(
                        <tr key={category.id} className="border-b border-gray-100">
                            <td className="px-3 py-3 text-gray-500">{category.id}</td>
                            <td className="px-3 py-3 font-medium">{category.name}</td>
                            <td className="px-3 py-3 text-gray-600">{category.description}</td>
                            <td className="px-3 py-3">
                                <CategoryActions
                                onEdit={()=> onEdit (category)}
                                onDelete={() => onDelete(category)}
                                />
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default CategoriesTable;