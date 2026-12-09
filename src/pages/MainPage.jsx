import { useCallback, useEffect, useMemo, useState } from "react";
import { Alert, Card, Checkbox, Col, Empty, Input, Row, Select, Spin, Tag, Typography } from "antd";
import { Link } from "react-router-dom";
import useFetch from "../hooks/useFetch.js";
import { getProducts } from "../services/api.js";

const { Title, Text } = Typography;

function getProductPrice(product) {
  const prices = product.colors
    .map((color) => Number(color.price))
    .filter(Number.isFinite);

  return prices.length ? Math.min(...prices) : null;
}

function isProductAvailable(product) {
  return product.colors.some(
    (color) => Array.isArray(color.sizes) && color.sizes.length > 0,
  );
}

function getProductImage(product) {
  return product.colors.find((color) => color.images?.length)?.images[0];
}

export default function MainPage() {
  const [productList, setProductList] = useState([]);
  const [search, setSearch] = useState("");
  const [onlyAvailable, setOnlyAvailable] = useState(false);
  const [sortOrder, setSortOrder] = useState("");

  const loadProducts = useCallback(async () => {
    const products = await getProducts();
    setProductList(products);
  }, []);
  const [fetchProducts, isLoading, error] = useFetch(loadProducts);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const visibleProducts = useMemo(() => {
    const normalizedSearch = search.trim().toLocaleLowerCase("ru");
    const filteredProducts = productList.filter((product) => {
      const matchesName = product.name.toLocaleLowerCase("ru").includes(normalizedSearch);
      return matchesName && (!onlyAvailable || isProductAvailable(product));
    });

    if (!sortOrder) {
      return filteredProducts;
    }

    return filteredProducts.sort((first, second) => {
      const firstPrice = getProductPrice(first);
      const secondPrice = getProductPrice(second);

      if (firstPrice === null) {
        return secondPrice === null ? 0 : 1;
      }

      if (secondPrice === null) {
        return -1;
      }

      return sortOrder === "asc" ? firstPrice - secondPrice : secondPrice - firstPrice;
    });
  }, [productList, search, onlyAvailable, sortOrder]);

  return (
    <>
      <Title level={2}>Каталог товаров</Title>
      <Row gutter={[16, 16]} align="middle" className="mb-6">
        <Col xs={24} md={10}>
          <Input
            allowClear
            placeholder="Поиск по названию"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </Col>
        <Col xs={24} sm={12} md={7}>
          <Checkbox
            checked={onlyAvailable}
            onChange={(event) => setOnlyAvailable(event.target.checked)}
          >
            Только в наличии
          </Checkbox>
        </Col>
        <Col xs={24} sm={12} md={7}>
          <Select
            aria-label="Сортировка по цене"
            value={sortOrder}
            onChange={setSortOrder}
            className="w-full"
            options={[
              { value: "", label: "Без сортировки" },
              { value: "asc", label: "Сначала дешевле" },
              { value: "desc", label: "Сначала дороже" },
            ]}
          />
        </Col>
      </Row>

      {error && <Alert type="error" showIcon title="Не удалось загрузить товары" description={error} />}
      {isLoading ? (
        <div className="flex justify-center p-12">
          <Spin size="large" />
        </div>
      ) : visibleProducts.length ? (
        <Row gutter={[16, 24]}>
          {visibleProducts.map((product) => {
            const image = getProductImage(product);
            const price = getProductPrice(product);

            return (
              <Col xs={24} sm={12} md={8} lg={6} key={product.id}>
                <Link
                  to={`/product/${product.id}`}
                  className="text-inherit no-underline"
                  aria-label={`Открыть товар: ${product.name}`}
                >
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
                            {price === null
                              ? "Цена не указана"
                              : `${price} ₽`}
                          </Text>
                          <div className="mt-2">
                            <Tag color={isProductAvailable(product) ? "green" : "default"}>
                              {isProductAvailable(product) ? "В наличии" : "Нет в наличии"}
                            </Tag>
                          </div>
                        </>
                      }
                    />
                  </Card>
                </Link>
              </Col>
            );
          })}
        </Row>
      ) : (
        <Empty description={error ? "Товары не загружены" : "Товары не найдены"} />
      )}
    </>
  );
}
