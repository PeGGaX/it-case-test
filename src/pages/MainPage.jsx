import { useCallback, useEffect, useMemo, useState } from "react";
import {
  Alert,
  Checkbox,
  Col,
  Empty,
  Input,
  Row,
  Select,
  Spin,
  Typography,
} from "antd";

import useFetch from "../hooks/useFetch.js";
import { getProducts } from "../services/api.js";
import ProductCard from "../components/product/productCard.jsx";
import {
  filterAndSortProducts,
  getProductPrice,
  isProductAvailable,
} from "../utils/productFilters.js";

const { Title } = Typography;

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

  const visibleProducts = useMemo(
    () => filterAndSortProducts(productList, search, onlyAvailable, sortOrder),
    [productList, search, onlyAvailable, sortOrder],
  );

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

      {error && (
        <Alert
          type="error"
          showIcon
          title="Не удалось загрузить товары"
          description={error}
        />
      )}
      {isLoading ? (
        <div className="flex justify-center p-12">
          <Spin size="large" />
        </div>
      ) : visibleProducts.length ? (
        <Row gutter={[16, 24]}>
          {visibleProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              image={getProductImage(product)}
              price={getProductPrice(product)}
              available={isProductAvailable(product)}
            />
          ))}
        </Row>
      ) : (
        <Empty
          description={error ? "Товары не загружены" : "Товары не найдены"}
        />
      )}
    </>
  );
}
