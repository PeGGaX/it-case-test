import { Layout, Menu } from "antd";
import { ShoppingCartOutlined, ShoppingOutlined } from "@ant-design/icons";
import { Link, useLocation } from "react-router-dom";

const { Header } = Layout;

export default function HeaderComponent() {
  const { pathname } = useLocation();
  const items = [
    {
      key: "/",
      label: <Link to="/">Каталог</Link>,
      icon: <ShoppingOutlined />,
    },
        {
      key: "/cart",
      label: <Link to="/cart">Корзина</Link>,
      icon: <ShoppingCartOutlined />,
    },
  ];

  return (
    <Header className="flex items-center justify-between gap-4">
      <Link to="/" className="logo mr-[20px] text-2xl">
        Тестовое it-case
      </Link>
      <Menu
        mode="horizontal"
        items={items}
        disabledOverflow
        selectedKeys={[pathname]}
      />
    </Header>
  );
}
