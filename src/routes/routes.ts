import { JSX, lazy, LazyExoticComponent } from "react";

type JSXComponent = () => JSX.Element;

interface Route {
  to: string;
  path: string;
  Component: LazyExoticComponent<JSXComponent> | JSXComponent;
  name: string;
}

const Lazy1 = lazy(
  () =>
    import(
      /* webpackChunkName: "LazyPage1" */ "../01-lazyload/pages/LazyPage1"
    ),
);

const shoppingStore = lazy(
  () => import("../02-component-patterns/pages/ShoppingPage"),
);

export const route: Route[] = [
  {
    to: "/lazy1",
    path: "lazy1",
    Component: Lazy1,
    name: "Lazy-1",
  },
  {
    to: "/shoppingStore",
    path: "shoppingStore",
    Component: shoppingStore,
    name: "Shopping Store",
  },
];
