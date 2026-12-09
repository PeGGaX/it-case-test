import { createBrowserRouter, Navigate } from "react-router";
import MainPage from "./pages/MainPage.tsx";
import CatalogPage from "./pages/CatalogPage.tsx";
import ProductPage from "./pages/ProductPage.tsx";
import Layout from "./layouts/Layout.tsx";

export const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      {
        path: "/",
        element: <MainPage />,
      },
      {
        path: "catalog",
        element: <CatalogPage />,
      },
    {
        path: "product/:id",
        element: <ProductPage />,
      },
    ],
  },
  { path: "*", element: <Navigate to="/" replace /> },
]);
