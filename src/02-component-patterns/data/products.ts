import { ProductProps } from "../interfaces/products.interfaces";

const product1 = {
  id: "1",
  title: "Coffee Mug - Card",
  img: "./coffee-mug.png",
};

const product2 = {
  id: "2",
  title: "Coffee Mug - Meme",
  img: "./coffeemug2.png",
};

export const products: ProductProps[] = [product1, product2];
