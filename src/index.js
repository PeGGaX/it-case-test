import React from "react";
import { ConfigProvider } from "antd";
import theme from "./config/themeConfig.js";
import { RouterProvider } from "react-router-dom";
import { router } from "./router.jsx";

import "./styles/tailwind.generated.css";
import { createRoot } from "react-dom/client";

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <ConfigProvider theme={theme}>
      <RouterProvider router={router} />
    </ConfigProvider>
  </React.StrictMode>,
);
