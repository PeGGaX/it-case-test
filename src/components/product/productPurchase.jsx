import { Button, Typography } from "antd";

const { Text } = Typography;
const currencyFormatter = new Intl.NumberFormat("ru-RU", {
  style: "currency",
  currency: "RUB",
});

export default function ProductPurchase({
  price,
  canAddToCart,
  addedToCart,
  onAddToCart,
}) {
  return (
    <div className="mt-8 flex flex-wrap items-center gap-4">
      <Text strong>
        {Number.isFinite(price)
          ? currencyFormatter.format(price)
          : "Цена не указана"}
      </Text>
      <Button type="primary" disabled={!canAddToCart} onClick={onAddToCart}>
        Добавить в корзину
      </Button>
      {addedToCart && <Text type="success">Добавлено в корзину</Text>}
    </div>
  );
}
