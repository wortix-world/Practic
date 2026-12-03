import Layout from "./layouts/Layout";
import HomePage from "./pages/HomePage";
import SimplePage from "./pages/SimplePage";
import AdminLayout from "./layouts/AdminLayout";
import { BrowserRouter, Routes, Route, Navigate, useLocation } from "react-router";
import CatalogPage from "./pages/CatalogPage";
import AdminCategoriesPage from "./pages/AdminCategoriesPage";
import AdminDashboardPage from "./pages/AdminDashboardPage";
import AdminOrdersPage from "./pages/AdminOrdersPage";
import AdminProductCreatePage from "./pages/AdminProductCreatePage";
import AdminProductsPage from "./pages/AdminProductsPage";
import ProductDetailsPage from "./pages/ProductDetailsPage";
import CartPage from "./pages/CartPage";
import { CartProvider } from "./context/CartContext";
import { AuthProvider, useAuth } from "./context/AuthContext";
import AuthPage from "./pages/AuthPage";

function ProtectedAdmin({ children }) {
  const { user, isAdmin, authError, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return <p className="p-6">Загрузка аккаунта...</p>;
  }

  if (authError) {
    return <p className="p-6 text-red-700">{authError}</p>;
  }

  if (!user || !user.emailVerified) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  }

  if (!isAdmin) {
    return (
      <main className="mx-auto max-w-3xl px-6 py-16">
        <h1 className="text-2xl font-semibold">Доступ запрещён</h1>
        <p className="mt-2 text-gray-600">
          У этого аккаунта нет прав администратора.
        </p>
        <a
          href="/"
          className="mt-6 inline-block rounded-lg bg-emerald-800 px-4 py-2 text-white"
        >
          На главную
        </a>
      </main>
    );
  }

  return children;
}

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <CartProvider>
          <Routes>
            <Route element={<Layout/>}>
              <Route index element={<HomePage/>}/>
              <Route path="products" element={<CatalogPage />} />
              <Route path="products/:id" element={<ProductDetailsPage />} />
              <Route path="new" element={<SimplePage title="Новинки"/>} />
              <Route path="sales" element={<SimplePage title="Скидки"/>} />
              <Route path="cart" element={<CartPage />} />
              <Route path="login" element={<AuthPage />}/>
              <Route path="register" element={<AuthPage register />}/>
            </Route>

            <Route
              path="admin"
              element={
                <ProtectedAdmin>
                  <AdminLayout />
                </ProtectedAdmin>
              }
            >
              <Route index element={<AdminDashboardPage />} />
              <Route path="products/new" element={<AdminProductCreatePage />} />
              <Route path="products/:id/edit" element={<AdminProductCreatePage />} />
              <Route path="products" element={<AdminProductsPage />} />
              <Route path="categories" element={<AdminCategoriesPage />} />
              <Route path="orders" element={<AdminOrdersPage />} />
            </Route>

            <Route path="*" element={<SimplePage title="Страница не найдена"/>}/>
          </Routes>
        </CartProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;