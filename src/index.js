import React from "react";
import { ConfigProvider } from "antd";
import theme from "./themeConfig";
import { RouterProvider } from "react-router";
import { router } from "./router.js";

import "./styles/tailwind.generated.css";
import { createRoot } from "react-dom/client";

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
        <ConfigProvider theme={theme}>
            <RouterProvider router={router} />
        </ConfigProvider>
  </React.StrictMode>,
);
