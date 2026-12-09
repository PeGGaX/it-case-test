import { Card, Col, Tag, Typography } from "antd";
import { Link } from "react-router-dom";
const { Text } = Typography;

export default function ProductCard({ product, price, image, available }) {
  return (
    <Col xs={24} sm={12} md={8} lg={6} key={product.id}>
      <Link to={`/product/${product.id}`} className="text-inherit no-underline">
        <Card
          hoverable
          cover={
            image ? (
              <div className="h-[220px] bg-[#f5f5f5] p-3">
                <img
                  src={image}
                  alt={product.name}
                  className="h-full w-full object-contain"
                />
              </div>
            ) : null
          }
        >
          <Card.Meta
            title={product.name}
            description={
              <>
                <Text strong>
                  {price === null ? "Цена не указана" : `от ${price} ₽`}
                </Text>
                <div className="mt-2">
                  <Tag color={available ? "green" : "default"}>
                    {available ? "В наличии" : "Нет в наличии"}
                  </Tag>
                </div>
              </>
            }
          />
        </Card>
      </Link>
    </Col>
  );
}
