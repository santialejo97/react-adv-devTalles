import { JSX, ReactElement } from "react";

export interface Props {
  product: ProductProps;
  children?: ReactElement | ReactElement[];
}

export interface ProductProps {
  id: string;
  title: string;
  img?: string;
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
  ({ children, product }: Props): JSX.Element;
  Title: ({ title }: { title?: string }) => JSX.Element;
  Image: ({ img }: { img?: string | undefined }) => JSX.Element;
  Buttons: () => JSX.Element;
}
