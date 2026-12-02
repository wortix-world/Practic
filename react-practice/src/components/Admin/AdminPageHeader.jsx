function AdminPageHeader({ title, children }) { // общий заголовок используеться на страницах товаров категорий и заказов 
  return (
    <div className="mb-6 flex items-center justify-between gap-3">
      <h1 className="text-2xl font-semibold">{title}</h1>
      {children}
    </div>
  );
}

export default AdminPageHeader;
