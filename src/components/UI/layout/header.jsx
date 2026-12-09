import { Layout, Menu } from "antd";
import { ShoppingOutlined, ShoppingCartOutlined } from "@ant-design/icons";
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
      label: <Link to="/">Корзина</Link>,
      icon: <ShoppingCartOutlined />,
    },
  ];

  return (
    <Header className="flex items-center justify-between">
      <Link to="/" className="logo mr-[20px] text-2xl">
        Тестовое it-case
      </Link>
      <Menu
        mode="horizontal"
        items={items}
        className="w-auto"
        disabledOverflow
        selectedKeys={[pathname]}
      />
    </Header>
  );
}
