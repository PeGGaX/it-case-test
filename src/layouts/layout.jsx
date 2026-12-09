import { Layout } from "antd";
import HeaderComponent from "../components/UI/layout/header";
import { Outlet } from "react-router-dom";

const { Content, Footer } = Layout;

export default function LayoutComponent() {
  return (
    <Layout>
      <HeaderComponent />
      <Content className="p-12">
        <Outlet />
      </Content>
      <Footer>Footer</Footer>
    </Layout>
  );
}
