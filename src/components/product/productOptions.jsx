import { Button, Typography } from "antd";

const { Text } = Typography;

export default function ProductOptions({
  colors,
  sizes,
  selectedColor,
  selectedSize,
  onSelectColor,
  onSelectSize,
}) {
  return (
    <>
      <section className="mt-8">
        <Text strong className="mb-3 block">
          Цвет
        </Text>
        <div className="flex flex-wrap gap-3">
          {colors.map((color) => (
            <Button
              key={color.id}
              type={color.id === selectedColor?.id ? "primary" : "default"}
              onClick={() => onSelectColor(color)}
            >
              {color.name}
            </Button>
          ))}
        </div>
      </section>

      <section className="mt-8">
        <Text strong className="mb-3 block">
          Размер
        </Text>
        <div className="flex flex-wrap gap-3">
          {sizes.map((size) => {
            const isAvailable = selectedColor?.sizes.some(
              (sizeId) => String(sizeId) === String(size.id),
            );

            return (
              <Button
                key={size.id}
                type={
                  String(size.id) === String(selectedSize)
                    ? "primary"
                    : "default"
                }
                disabled={!isAvailable}
                onClick={() => onSelectSize(size)}
              >
                {size.name}
              </Button>
            );
          })}
        </div>
        {!selectedColor?.sizes.length && (
          <Text type="secondary" className="mt-2 block">
            Этот цвет сейчас недоступен
          </Text>
        )}
      </section>
    </>
  );
}
