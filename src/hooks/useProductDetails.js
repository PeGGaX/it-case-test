import { useCallback, useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";
import useFetch from "./useFetch.js";
import { getProduct, getSizes } from "../services/api.js";

function getInitialColor(product, colorId) {
  return (
    product.colors.find((color) => String(color.id) === colorId) ??
    product.colors.find((color) => color.sizes.length > 0) ??
    product.colors[0] ??
    null
  );
}

function getInitialSize(color, sizeId, sizes) {
  if (!color) {
    return null;
  }

  const requestedSize = color.sizes.find(
    (availableSizeId) => String(availableSizeId) === sizeId,
  );
  const requestedSizeExists = sizes.some(
    (size) => String(size.id) === String(requestedSize),
  );

  return requestedSizeExists ? requestedSize : color.sizes[0] ?? null;
}

export default function useProductDetails(productId) {
  const { addItem } = useCart();
  const [searchParams, setSearchParams] = useSearchParams();
  const colorId = searchParams.get("color");
  const sizeId = searchParams.get("size");
  const [product, setProduct] = useState(null);
  const [sizes, setSizes] = useState([]);
  const [selectedColor, setSelectedColor] = useState(null);
  const [selectedSize, setSelectedSize] = useState(null);
  const [addedToCart, setAddedToCart] = useState(false);

  const loadProduct = useCallback(async () => {
    const [loadedProduct, loadedSizes] = await Promise.all([
      getProduct(productId),
      getSizes(),
    ]);

    setProduct(loadedProduct);
    setSizes(loadedSizes);
  }, [productId]);

  const [fetchProduct, isLoading, error] = useFetch(loadProduct);

  useEffect(() => {
    fetchProduct();
  }, [fetchProduct]);

  useEffect(() => {
    if (!product) {
      return;
    }

    const initialColor = getInitialColor(product, colorId);
    setSelectedColor(initialColor);
    setSelectedSize(getInitialSize(initialColor, sizeId, sizes));
  }, [product, colorId, sizeId, sizes]);

  function updateSelectionInUrl(color, size) {
    const nextSearchParams = new URLSearchParams(searchParams);
    nextSearchParams.set("color", String(color.id));

    if (size === null) {
      nextSearchParams.delete("size");
    } else {
      nextSearchParams.set("size", String(size));
    }

    setSearchParams(nextSearchParams);
  }

  function selectColor(color) {
    const initialSize = color.sizes[0] ?? null;
    setSelectedColor(color);
    setSelectedSize(initialSize);
    updateSelectionInUrl(color, initialSize);
    setAddedToCart(false);
  }

  function selectSize(size) {
    setSelectedSize(size.id);
    if (selectedColor) {
      updateSelectionInUrl(selectedColor, size.id);
    }
    setAddedToCart(false);
  }

  function addSelectedItem() {
    if (!product || !selectedColor || selectedSize === null) {
      return;
    }

    const size = sizes.find(
      (availableSize) => String(availableSize.id) === String(selectedSize),
    );
    if (!size) {
      return;
    }

    addItem({
      productId: product.id,
      colorId: selectedColor.id,
      sizeId: size.id,
      productName: product.name,
      colorName: selectedColor.name,
      sizeName: size.name,
      image: selectedColor.images[0] ?? null,
      price: Number(selectedColor.price),
    });
    setAddedToCart(true);
  }

  const isSelectedSizeAvailable =
    selectedColor &&
    selectedSize !== null &&
    selectedColor.sizes.some(
      (availableSizeId) => String(availableSizeId) === String(selectedSize),
    );

  return {
    product,
    sizes,
    selectedColor,
    selectedSize,
    selectedPrice: Number(selectedColor?.price),
    isSelectedSizeAvailable,
    isLoading,
    error,
    addedToCart,
    selectColor,
    selectSize,
    addSelectedItem,
  };
}
