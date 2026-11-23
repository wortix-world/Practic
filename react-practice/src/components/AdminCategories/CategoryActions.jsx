function CategoryActions({onEdit, onDelete}) {
    return(
        <div className="flex justify-end gap-2">
            <button type="button"
            onClick={onEdit}
            className="rounded-lg border border-gray-300 px-3 py-1.5 text-sm hover:bg-gray-100">
                Изменить
            </button>
            <button type="button"
            onClick={onDelete}
            className="rounded-lg border border-red-200 px-3 py-1.5 text-sm text-red-700 hover:bg-red-50"> 
                Удалить 
            </button>
        </div>
    );
}

export default CategoryActions;