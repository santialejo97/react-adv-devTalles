import { JSX } from "react";
import type { ProductCardProps } from "../components/ProductCard";
import {
  ProductImageProps,
  ProductTitleProps,
  Props as ProductButtonsComponentProps,
} from "../components";

export interface ProductProps {
  id: string;
  img?: string;
  title: string;
}

export interface ProductButtonsProps {
  counter: number;
  increaseBy: (value: number) => void;
}

export interface ProductContextProps extends Pick<
  ProductButtonsProps,
  "counter" | "increaseBy"
> {
  product: ProductProps;
}

export interface ProductCardHOCProps {
  ({ children, product }: ProductCardProps): JSX.Element;
  Buttons: (Props: ProductButtonsComponentProps) => JSX.Element;
  Image: (Props: ProductImageProps) => JSX.Element;
  Title: (Props: ProductTitleProps) => JSX.Element;
}

export interface OnChangeArgs {
  product: ProductProps;
  count: number;
}

export interface ProductInCard extends ProductProps {
  count: number;
}
