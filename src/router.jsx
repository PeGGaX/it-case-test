import { createBrowserRouter, Navigate } from "react-router-dom";
import MainPage from "./pages/MainPage.jsx";
import ProductPage from "./pages/ProductPage.jsx";
import LayoutComponent from "./layouts/layout.jsx";

export const router = createBrowserRouter([
  {
    element: <LayoutComponent />,
    children: [
      {
        path: "/",
        element: <MainPage />,
      },
      {
        path: "product/:id",
        element: <ProductPage />,
      },
    ],
  },
  { path: "*", element: <Navigate to="/" replace /> },
]);
