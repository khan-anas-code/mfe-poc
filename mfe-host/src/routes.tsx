import React from "react";
import type { RouteObject } from "react-router-dom";

const Products = React.lazy(() => import("mfeManageProduct/ProductListing"));
const Categories = React.lazy(() => import("mfeManageCategory/CategoryListing"));

export const routes: RouteObject[] = [
  {
    path: "/",
    element: <Products />,
  },
  {
    path: "/category",
    element: <Categories/>,
  },
];
