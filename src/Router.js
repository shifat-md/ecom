import { createBrowserRouter } from "react-router";
import Home from "./pages/Home";
import Shop from "./pages/Shop";
import RootLayout from "./RootLayout";
import ProductDetails from "./components/ProductDetails";
import Cart from "./components/Cart";
import Wishlist from "./components/Wishlist";
import Contact from "./pages/Contact";
import About from "./pages/About";
import SignUp from "./pages/SignUp";
import Checkout from "./pages/Checkout";

export const Router = createBrowserRouter([
   {
    path: "/",
    Component: RootLayout,
    children: [
      { index: true, Component: Home },
      { path: "shop", Component: Shop },
      { path: "productDetails/:id", Component: ProductDetails },
      { path: "cart", Component: Cart },
      { path: "wishlist", Component: Wishlist },
      { path: "contact", Component: Contact },
      { path: "about", Component: About },
      { path: "signup", Component: SignUp },
      { path: "checkout", Component: Checkout },
      
    ],
  },
]);
