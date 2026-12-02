import Layout from "./layouts/Layout";
import HomePage from "./pages/HomePage";
import SimplePage from "./pages/SimplePage";
import AdminLayout from "./layouts/AdminLayout";
import { BrowserRouter, Routes, Route } from "react-router";
import CatalogPage from "./pages/CatalogPage";
import AdminCategoriesPage from "./pages/AdminCategoriesPage";
import AdminDashboardPage from "./pages/AdminDashboardPage";
import AdminOrdersPage from "./pages/AdminOrdersPage";
import AdminProductCreatePage from "./pages/AdminProductCreatePage";
import AdminProductsPage from "./pages/AdminProductsPage";
import ProductDetailsPage from "./pages/ProductDetailsPage";
import CartPage from "./pages/CartPage";
import { CartProvider } from "./context/CartContext";

function App() {
  return (
    <BrowserRouter>
      <CartProvider>
        <Routes>
          <Route element={<Layout/>}>
            <Route index element={<HomePage/>}/>
            <Route path="products" element={<CatalogPage />} />
            <Route path="products/:id" element={<ProductDetailsPage />} />
            <Route path="new" element={<SimplePage title="Новинки"/>} />
            <Route path="sales" element={<SimplePage title="Скидки"/>} />
            <Route path="cart" element={<CartPage />} />
            <Route path="login" element={<SimplePage title="Вход"/>} />   
            <Route path="register" element={<SimplePage title="Регистрация"/>}/>
          </Route>

          <Route path="admin" element={<AdminLayout />}>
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
    </BrowserRouter>
  );
}

export default App;