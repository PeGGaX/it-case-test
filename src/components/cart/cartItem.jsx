import { Button, Card, Col, Image, InputNumber, Row, Typography } from "antd";
import { Link } from "react-router-dom";

const { Text } = Typography;
const currencyFormatter = new Intl.NumberFormat("ru-RU", {
  style: "currency",
  currency: "RUB",
});

export default function CartItem({ item, onQuantityChange, onRemove }) {
  return (
    <Card>
      <Row gutter={[16, 16]} align="middle">
        <Col xs={24} sm={6} md={4}>
          {item.image ? (
            <Image
              src={item.image}
              alt={item.productName}
              preview={false}
              className="h-32 w-full bg-[#f5f5f5] object-contain"
            />
          ) : (
            <div className="flex h-32 items-center justify-center bg-[#f5f5f5]">
              Нет изображения
            </div>
          )}
        </Col>
        <Col xs={24} sm={18} md={20}>
          <Row gutter={[16, 12]} align="middle">
            <Col xs={24} md={8}>
              <Link to={`/product/${item.productId}`}>
                <Text strong>{item.productName}</Text>
              </Link>
              <div>Цвет: {item.colorName}</div>
              <div>Размер: {item.sizeName}</div>
            </Col>
            <Col xs={12} md={4}>
              Цена: {currencyFormatter.format(item.price)}
            </Col>
            <Col xs={12} md={4}>
              <InputNumber
                aria-label={`Количество: ${item.productName}`}
                min={1}
                max={99}
                precision={0}
                value={item.quantity}
                onChange={(quantity) => {
                  if (quantity !== null) {
                    onQuantityChange(quantity);
                  }
                }}
              />
            </Col>
            <Col xs={16} md={4}>
              <Text strong>
                {currencyFormatter.format(item.price * item.quantity)}
              </Text>
            </Col>
            <Col xs={8} md={4}>
              <Button danger onClick={onRemove}>
                Удалить
              </Button>
            </Col>
          </Row>
        </Col>
      </Row>
    </Card>
  );
}
