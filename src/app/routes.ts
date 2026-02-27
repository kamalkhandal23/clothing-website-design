import { createBrowserRouter } from "react-router";
import Home from "./pages/Home";
import ProductListing from "./pages/ProductListing";
import ProductDetail from "./pages/ProductDetail";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Home,
  },
  {
    path: "/category/:categoryName",
    Component: ProductListing,
  },
  {
    path: "/product/:productId",
    Component: ProductDetail,
  },
]);
