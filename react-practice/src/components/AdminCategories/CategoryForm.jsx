import {useState} from "react";

function CategoryForm({category, onSubmit, onCancel}) {
     const [name, setName] = useState(category?.name ?? "");
     const [description, setDescription] = useState(category?.description ?? "");

     const handleSubmit = (event) => {
        event.preventDefault();
        if (!name.trim()) return;
        onSubmit({name: name.trim(), description: description.trim() });
    };
     const field = 
     "w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-emerald-800 focus:outline-none focus:ring-2 focus:ring-emerald-800/20";


     return (
        <form
            onSubmit={handleSubmit}
            className="mb-6 space-y-4 rounded-xl border border-gray-200 bg-gray-50 p-4"
        >
            <h2 className="text-lg font-semibold">
                {category ? "Редактирование категории" : "Новая категория"}
            </h2>

            <div>
                <label htmlFor="category-name" className="mb-2 block text-sm font-medium">
                    Название
                </label>
                <input
                    id="category-name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className={field}
                    required
                />
            </div>

            <div>
                <label htmlFor="category-description" className="mb-2 block text-sm font-medium">
                    Описание
                </label>
                <input
                    id="category-description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className={field}
                />
            </div>

            <div className="flex gap-2">
                <button
                type="submit"
                className="rounded-lg bg-emerald-800 px-4 py-2 text-sm font-medium text-white"
                >
                    {category ? "Сохранить" : "Добавить"}
                </button>
                <button type="button"
                onClick={onCancel}
                className="rounded-lg border border-gray-300 px-4 py-2 text-sm">
                    Отмена
                </button>
            </div>
        </form>
     )
 }

export default CategoryForm;