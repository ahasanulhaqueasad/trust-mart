import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { HelmetProvider } from "react-helmet-async";
import { createBrowserRouter, RouterProvider } from "react-router-dom";

import "./index.css";

import MainLayout from "./layouts/MainLayout";

import Home from "./pages/Home";
import AboutUs from "./pages/AboutUs";
import Products from "./pages/Products";
import ProductDetails from "./pages/ProductDetails";
import DirectContact from "./pages/DirectContact";
import SourceInformation from "./pages/SourceInformation";
import QualityAssurance from "./pages/QualityAssurance";
import CarefulPackaging from "./pages/CarefulPackaging";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import Paikari from "./pages/Paikari";

import CartProvider from "./context/CartProvider";

// Admin Components
import AdminLogin from "./admin/AdminLogin";
import AdminRoute from "./admin/AdminRoute";
import AdminDashboard from "./admin/AdminDashboard";
import AdminProducts from "./admin/AdminProducts";
import AdminOrders from "./admin/AdminOrders";
import AdminCategories from "./admin/AdminCategories";
import AdminCustomers from "./admin/AdminCustomers";
import AdminPayments from "./admin/AdminPayments";
import AdminReviews from "./admin/AdminReviews";
import AdminSettings from "./admin/AdminSettings";

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      { index: true, element: <Home /> },
      { path: "about", element: <AboutUs /> },
      { path: "products", element: <Products /> },
      { path: "products/:id", element: <ProductDetails /> },
      { path: "contact", element: <DirectContact /> },
      { path: "source-information", element: <SourceInformation /> },
      { path: "quality-assurance", element: <QualityAssurance /> },
      { path: "careful-packaging", element: <CarefulPackaging /> },
      { path: "cart", element: <Cart /> },
      { path: "checkout", element: <Checkout /> },
      { path: "paikari", element: <Paikari /> },
    ],
  },

  {
    path: "/admin/login",
    element: <AdminLogin />,
  },

  {
    path: "/admin",
    element: <AdminRoute />,
    children: [
      {
        element: <AdminDashboard />,
        children: [
          {
            index: true,
            element: (
              <div className="rounded-2xl bg-white p-8 shadow-sm">
                <h1 className="text-2xl font-bold text-gray-900">
                  Welcome to Trust Mart Admin
                </h1>
                <p className="mt-2 text-gray-500">
                  বাম পাশের মেনু থেকে আপনার পছন্দের প্যানেল নির্বাচন করুন।
                </p>
              </div>
            ),
          },
          { path: "products", element: <AdminProducts /> },
          { path: "orders", element: <AdminOrders /> },
          { path: "customers", element: <AdminCustomers /> },
          { path: "categories", element: <AdminCategories /> },
          { path: "payments", element: <AdminPayments /> },
          { path: "reviews", element: <AdminReviews /> },
          { path: "settings", element: <AdminSettings /> },
        ],
      },
    ],
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <HelmetProvider>
      <CartProvider>
        <RouterProvider router={router} />
      </CartProvider>
    </HelmetProvider>
  </StrictMode>,
);
