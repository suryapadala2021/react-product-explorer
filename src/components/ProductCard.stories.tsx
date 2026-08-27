import type { Meta, StoryObj } from "@storybook/react-vite";

import { ProductCard } from "./ProductCard";

const meta = {
  title: "Products/ProductCard",
  component: ProductCard,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  args: {
    product: {
      id: 1,
      title: "Wireless Headphones",
      price: 129.99,
      category: "audio",
      rating: 4.7,
      thumbnail: "https://cdn.dummyjson.com/product-images/mobile-accessories/apple-airpods-max-silver/thumbnail.webp",
    },
  },
} satisfies Meta<typeof ProductCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const LongProductName: Story = {
  args: {
    product: {
      ...meta.args.product,
      id: 2,
      title: "Premium Noise-Cancelling Wireless Headphones with Travel Case",
    },
  },
};

export const BudgetProduct: Story = {
  args: {
    product: {
      ...meta.args.product,
      id: 3,
      title: "USB-C Earbuds",
      price: 19.99,
      rating: 4.1,
    },
  },
};
