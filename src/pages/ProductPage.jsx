import { Alert, Spin, Typography } from "antd";
import { Link, useParams } from "react-router-dom";
import ProductGallery from "../components/product/productGallery.jsx";
import ProductOptions from "../components/product/productOptions.jsx";
import ProductPurchase from "../components/product/productPurchase.jsx";
import useProductDetails from "../hooks/useProductDetails.js";

const { Title, Text } = Typography;

export default function ProductPage() {
  const { id } = useParams();
  const {
    product,
    sizes,
    selectedColor,
    selectedSize,
    selectedPrice,
    isSelectedSizeAvailable,
    isLoading,
    error,
    addedToCart,
    selectColor,
    selectSize,
    addSelectedItem,
  } = useProductDetails(id);

  if (isLoading) {
    return (
      <div className="flex justify-center p-12">
        <Spin size="large" />
      </div>
    );
  }

  if (error || !product) {
    return (
      <>
        <Alert
          type="error"
          showIcon
          title="Товар не найден"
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
      <Text type="secondary">{product.brand}</Text>

      <ProductGallery product={product} color={selectedColor} />
      <ProductOptions
        colors={product.colors}
        sizes={sizes}
        selectedColor={selectedColor}
        selectedSize={selectedSize}
        onSelectColor={selectColor}
        onSelectSize={selectSize}
      />
      {selectedColor && (
        <ProductPurchase
          price={selectedPrice}
          canAddToCart={
            Boolean(isSelectedSizeAvailable) && Number.isFinite(selectedPrice)
          }
          addedToCart={addedToCart}
          onAddToCart={addSelectedItem}
        />
      )}
    </>
  );
}
