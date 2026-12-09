import { useCallback, useEffect, useState } from "react";
import {
  Alert,
  Button,
  Card,
  Col,
  Empty,
  Image,
  Row,
  Space,
  Spin,
  Tag,
  Typography,
} from "antd";
import { Link, useParams } from "react-router-dom";
import useFetch from "../hooks/useFetch.js";
import { getProduct, getSizes } from "../services/api.js";

const { Title, Text, Paragraph } = Typography;

export default function ProductPage() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  const loadProduct = useCallback(async () => {
    const result = await getProduct(id);
    setProduct(result);
    setSelectedColor(result.colors[0]);
  }, [id]);

  const loadSizes = useCallback(async () => {
    const result = await getSizes();
    setSizes(result);
    setSelectedSize(product.colors[0].sizes[0]);
  }, [product]);

  const [fetchProduct, isLoading, error] = useFetch(loadProduct);
  const [fetchSizes, isSizesLoading, sizesError] = useFetch(loadSizes);
  const [selectedColor, setSelectedColor] = useState(null);
  const [selectedSize, setSelectedSize] = useState(null);
  const [sizes, setSizes] = useState(null);

  useEffect(() => {
    fetchProduct();
    fetchSizes();
  }, [fetchProduct, fetchSizes]);

  function selectColor(arg) {
    setSelectedColor(arg);
    setSelectedSize(arg.sizes[0]);
  }

  if (isLoading || isSizesLoading) {
    return (
      <div className="flex justify-center p-12">
        <Spin size="large" />
      </div>
    );
  }

  if ((error && sizesError) || !product) {
    return (
      <>
        <Alert
          type="error"
          showIcon
          title="Не удалось загрузить товар"
          description={error}
        />
        <Link to="/">Вернуться в каталог</Link>
      </>
    );
  }

  return (
    <>
      <Link to="/" className="mb-4 inline-block">
        Вернуться в каталог
      </Link>
      <Title level={2}>{product.name}</Title>
      {product.colors.map((color) => (
        <div
          className="max-w-[600px] flex items-center"
          hidden={selectedColor.name !== color.name}
          key={color.id}
        >
          {color.images.map((image) => (
            <Image
              key={image}
              src={image}
              height={400}
              alt={`${product.name} — ${color.name}`}
              preview={false}
              className="h-[260px] w-full object-contain"
            />
          ))}
        </div>
      ))}
      <div className="mt-8 flex gap-4">
        {product.colors.map((color) => (
          <Button
            key={color.id}
            type={color.name === selectedColor.name ? "primary" : "secondary"}
            onClick={() => {
              selectColor(color);
            }}
            disabled={color.sizes.length === 0}
          >
            {color.name}
          </Button>
        ))}
      </div>
      <div className="mt-8 flex gap-4">
        {selectedColor.sizes.length !== 0 ? (
          sizes.map((size) => (
            <Button
              key={size.id}
              type={size.id === selectedSize ? "primary" : "secondary"}
              disabled={!selectedColor.sizes.includes(size.id)}
              onClick={() => {
                setSelectedSize(size.id);
              }}
            >
              {size.name}
            </Button>
          ))
        ) : (
          <Text strong>Товар не в наличии</Text>
        )}
      </div>
      <div className="mt-8 flex gap-4">
        <Text strong>
          {selectedColor.price === null
            ? "Цена не указана"
            : `${selectedColor.price} ₽`}
        </Text>
      </div>
      {/* <Row gutter={[16, 16]} className="mt-4">
        {product.colors.map((color) => (
          <Col xs={24} sm={12} lg={8} key={color.id}>
            <Card title={color.name}>
              <Space direction="vertical" size="middle" className="w-full">
                {color.images.length ? (
                  <div className="grid grid-cols-2 gap-2">
                    {color.images.map((image) => (
                      <Image
                        key={image}
                        src={image}
                        alt={`${product.name} — ${color.name}`}
                        preview={false}
                        className="h-[260px] w-full bg-[#f5f5f5] object-contain"
                      />
                    ))}
                  </div>
                ) : (
                  <Empty
                    image={Empty.PRESENTED_IMAGE_SIMPLE}
                    description="Нет изображения"
                  />
                )}
                <Text strong>
                  {new Intl.NumberFormat("ru-RU", {
                    style: "currency",
                    currency: "RUB",
                  }).format(Number(color.price))}
                </Text>
                {color.description && (
                  <Paragraph>{color.description}</Paragraph>
                )}
                <Tag color={color.sizes.length ? "green" : "default"}>
                  {color.sizes.length
                    ? `Размеров в наличии: ${color.sizes.length}`
                    : "Нет в наличии"}
                </Tag>
              </Space>
            </Card>
          </Col>
        ))}
      </Row> */}
    </>
  );
}
