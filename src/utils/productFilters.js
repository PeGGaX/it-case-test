export function getProductPrice(product) {
  const prices = product.colors
    .map((color) => Number(color.price))
    .filter(Number.isFinite);

  return prices.length ? Math.min(...prices) : null;
}

export function isProductAvailable(product) {
  return product.colors.some(
    (color) => Array.isArray(color.sizes) && color.sizes.length > 0,
  );
}

export function filterAndSortProducts(
  products,
  search,
  onlyAvailable,
  sortOrder,
) {
  const normalizedSearch = search.trim().toLocaleLowerCase("ru");
  const filteredProducts = products.filter((product) => {
    const matchesName = product.name
      .toLocaleLowerCase("ru")
      .includes(normalizedSearch);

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

    return sortOrder === "asc"
      ? firstPrice - secondPrice
      : secondPrice - firstPrice;
  });
}
