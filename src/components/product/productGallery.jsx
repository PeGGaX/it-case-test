import { Image, Typography } from "antd";

const { Text } = Typography;

export default function ProductGallery({ product, color }) {
  if (!color?.images.length) {
    return <Text className="mt-4 block">Нет изображений</Text>;
  }

  return (
    <div className="mt-4 grid max-w-[600px] grid-cols-2 gap-2">
      {color.images.map((image) => (
        <Image
          key={image}
          src={image}
          alt={`${product.name} — ${color.name}`}
          preview={false}
          className="h-[260px] w-full object-contain"
        />
      ))}
    </div>
  );
}
