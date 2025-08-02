import { createBrowserRouter } from "react-router-dom";
import Register from "../components/Register";
import Login from "../components/Login";
import Root from "../components/Root";
import Home from "../components/Home/Home";
import ErrorPage from "../ErrorPage/ErrorPage";
import Disclaimer from "../FooterPages/Disclaimer";
import PrivacyPolicy from "../FooterPages/PrivacyPolicy";
import TermsAndConditions from "../FooterPages/TermsAndConditions";
import AboutUs from "../components/pages/AboutUs";
import Contact from "../components/pages/Contact";
import Team from "../components/pages/Team";
import FAQs from "../FooterPages/FAQs";
import RefundPolicy from "../FooterPages/RefundPolicy";
import Profile from "../components/Profile";

// Admin Components
import AdminLayout from "../components/Admin/AdminLayout";
import Dashboard from "../components/Admin/Dashboard";
import ProductForm from "../components/Admin/ProductForm";
import EnrollPage from "../components/pages/EnrollPage";
import PrivateRoute from "./PrivateRoute";
import Enrolled from "../components/Admin/Enrolled";
import MyCourse from "../components/User/MyCourse";
import AllProducts from "../components/Admin/AllProducts";
import CheckoutPage from "../components/Home/CheckoutPage";
import CartPage from "../components/CartPage";


export const router = createBrowserRouter([ 
  {
    path: "/",
    element: <Root />,
    errorElement: <ErrorPage />,
    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "/enroll/:id",
        element:<PrivateRoute><EnrollPage/></PrivateRoute>
      },
      {
        path: "/contact",
        element: <Contact/>,
      },
      {
        path: "/checkout",
        element: <CheckoutPage/>,
      },
      {
        path: "/cart",
        element: <CartPage/>,
      },
      {
        path: "/about",
        element: <AboutUs/>,
      },
      {
        path: "/team",
        element: <Team/>,
      },
      {
        path: "/mycourse",
        element:<PrivateRoute> <MyCourse/></PrivateRoute>,
      },
      {
        path: "/disclaimer",
        element: <Disclaimer />,
      },
      {
        path: "/privacy-policy",
        element: <PrivacyPolicy />,
      },
      {
        path: "/terms&condition",
        element: <TermsAndConditions />,
      },
      {
        path: "/FAQs",
        element: <FAQs/>,
      },
      {
        path: "/refund-policy",
        element: <RefundPolicy/>,
      },
      {
        path: "/profile",
        element: <PrivateRoute ><Profile/></PrivateRoute>,
      },
      {
        path: "/register",
        element: <Register />,
      },
      {
        path: "/login",
        element: <Login />,
      },
    ],
  },

  // 🔐 Admin Routes (separate layout for admin)
  {
    path: "/admin",
    element:<PrivateRoute><AdminLayout/></PrivateRoute>,
    children: [
      { index: true, element: <Dashboard /> },
      { path: "productform", element: <ProductForm/> },
      { path: "enroll", element: <Enrolled /> },
      { path: "all-product", element: <AllProducts/> },
    ],
  }  
]);
