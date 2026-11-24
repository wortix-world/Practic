import {useEffect, useState} from "react";
import CategoriesTable from "../components/AdminCategories/CategoryTable";
import CategoryForm from "../components/AdminCategories/CategoryForm";
import {
    getCategories,
    createCategory,
    updateCategory,
    deleteCategory,
} from "../api/categories";
 import {getProducts, updateProductCategory} from "../api/products";
 import ApiTest from "../components/AdminCategories/ApiTest";

function AdminCategoriesPage() {
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [formOpen, setFormOpen] = useState(false);
    const [editing, setEditing] = useState(null);
    const [products, setProducts] = useState([])

    useEffect(() => {
      Promise.all([getCategories(), getProducts()])
      .then(([categoriesData, productsData]) =>{
        setCategories(categoriesData);
        setProducts(productsData);
      })
      .catch((err)=> setError(err.message))
      .finally(()=> setLoading(false));
    }, []);

    const openCreate = () => {
        setEditing(null);
        setFormOpen(true);
    };

    const openEdit = (category) => {
        setEditing(category);
        setFormOpen(true);
    };

    const closeForm = () => {
        setFormOpen(false);
        setEditing(null);
    };

    const handleSubmit = async (data) => {
        try{
            if(editing){
                const oldName = editing.name;
                const update = await updateCategory(editing.id, data);

                if (oldName !== data.name) {
                    await Promise.all(
                        products
                            .filter((p) => p.category === oldName)
                            .map((p)=> updateProductCategory(p.id, data.name))
                    );
                    setProducts((prev)=> 
                    prev.map((p)=> 
                            p.category === oldName ? {...p, category: data.name} : p
                        )
                    );
                }
                setCategories((prev) => 
                    prev.map((c)=> (c.id === update.id ? update : c ))
                );
            }else {
                const created = await createCategory(data);
                setCategories((prev)=> [...prev, created]);
            }
            setError("");
            closeForm();
        } catch (err) {
            setError(err.message)
        }
    };

    const handleDelete = async (category) => {
        const used =products.filter((p) => p.category === category.name).length;
        if (used > 0){
            setError(`Нельзя удалить <<${category.name}>>: в категории товаров - ${used}`);
            return;
        }
        if (!window.confirm(`Удалить категорию «${category.name}»?`)) return;

        try {
            await deleteCategory(category.id);
            setCategories((prev) => prev.filter((item) => item.id !== category.id));
            setError("");
        } catch (err) {
            setError(err.message);
        }
    };

    return (
        <section>
            <div className="mb-6 flex items-center justify-between gap-3">
                <h1 className="text-2xl font-semibold">Управление категориями</h1>
                <button
                    type="button"
                    onClick={openCreate}
                    className="rounded-lg bg-emerald-800 px-4 py-2 text-sm font-medium text-white"
                >
                    + Добавить 
                </button>
            </div>

            {error && <p className="mb-4 text-sm text-red-700">{error}</p>}
            
            <ApiTest/>

            {formOpen && (
                <CategoryForm
                    key={editing?.id??"new"}
                    category={editing}
                    onSubmit={handleSubmit}
                    onCancel={closeForm}
                />
            )}

            {loading ? (
                <p>Загрузка категорий...</p>
            ) : (
                <CategoriesTable
                    categories={categories}
                    onEdit={openEdit}
                    onDelete={handleDelete}
                />
            )}
        </section>
    );
}

export default AdminCategoriesPage;

