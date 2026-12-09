import { Empty, Space, Typography } from "antd";
import { Link } from "react-router-dom";
import CartItem from "../components/cart/cartItem.jsx";
import { useCart } from "../context/CartContext.jsx";

const { Title, Text } = Typography;
const currencyFormatter = new Intl.NumberFormat("ru-RU", {
  style: "currency",
  currency: "RUB",
});

export default function CartPage() {
  const { items, totalPrice, updateQuantity, removeItem } = useCart();

  return (
    <>
      <Title level={2}>Корзина</Title>
      {items.length === 0 ? (
        <Empty description="Корзина пуста">
          <Link to="/">Перейти в каталог</Link>
        </Empty>
      ) : (
        <Space orientation="vertical" size="middle" className="w-full">
          {items.map((item) => (
            <CartItem
              key={JSON.stringify([item.productId, item.colorId, item.sizeId])}
              item={item}
              onQuantityChange={(quantity) => updateQuantity(item, quantity)}
              onRemove={() => removeItem(item)}
            />
          ))}
          <div className="flex justify-end gap-3 text-lg">
            <Text strong>Итого:</Text>
            <Text strong>{currencyFormatter.format(totalPrice)}</Text>
          </div>
        </Space>
      )}
    </>
  );
}
