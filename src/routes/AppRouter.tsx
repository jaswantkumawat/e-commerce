import { createBrowserRouter } from "react-router-dom";
import MainLayout from "../layout/MainLayout";
import ProductList from "../pages/ProductListing";
import ProductDetails from "../pages/ProductDetails";
import Cart from "../pages/Cart";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      { index: true, element: <ProductList /> },
      { path: "/:slug", element: <ProductDetails /> },
      { path: "cart", element: <Cart /> }
    ],
  },
]);