/* eslint-disable react/prop-types */
// src/Routes..jsx
import { Route, Routes } from "react-router-dom";
import Home from "../pages/Home";
import Login from "../pages/Login";
import Store from "../pages/Store";
import Register from "../pages/Register";
import ContactUs from "../pages/ContactUs";
import AboutUs from "../pages/AboutUs";
import NotFound from "../pages/NotFound";
// import ProtectedRoute from "../routes/ProtectedRoute";
import VerifyEmail from "../pages/VerifyEmail";
import Profile from "../pages/Profile";
import ForgetPassword from "../pages/ForgetPassword";
import PasswordReset from "../pages/PasswordReset";
import Unauthorized from "../pages/Unauthorized";
import Users from "../pages/Admin/Users";
import Product from "../pages/Admin/Product";
import Category from "../pages/Admin/Category";
import DashboardLayout from "../pages/Admin/DashboardLayout";
import Dashboard from "../pages/Admin/Dashboard";
import EditCegory from "../pages/Admin/EditCegory";
import EditProduct from "../pages/Admin/EditProduct";
import ProductDetails from "../pages/ProductDetails";
import WishList from "../pages/WishList";
import EditViewImages from "../pages/EditViewImages";
import CartList from "../pages/CartList";
import OrderInfo from "../pages/OrderInfo";
import Orders from "../pages/Admin/Orders";
import PaymentSuccess from "../pages/PaymentSuccess";
import PaymentPage from "../pages/PaymentPage";
import Orderdetails from "../pages/Orderdetails";

const AppRoutes = ({ user }) => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />

      <Route path="/login" element={!user ? <Login /> : <Home />} />
      <Route path="/register" element={!user ? <Register /> : <Home />} />
      <Route path="/forget-password" element={<ForgetPassword />} />
      <Route path="/password-reset" element={<PasswordReset />} />
      <Route
        path="/verify-email"
        element={user ? <VerifyEmail /> : <Login />}
      />
      <Route path="/order_info/:id" element={ user ? <Orderdetails />: <Login />} />
      <Route path="/profile" element={user ? <Profile /> : <Login />} />
      <Route path="/wishlist" element={user ? <WishList /> : <Login/>} />
      <Route path="cartlist" element={user ?<CartList/> : <Login/> } />
      <Route path="/delivery-address" element={user ?<OrderInfo/> : <Login/> } />
      <Route path="/payment-success" element={user ?<PaymentSuccess/> : <Login/> } />
      <Route path="/checkout" element={user ?<PaymentPage/> : <Login/> } />
      <Route
        path="/"
        element={
          user && user.role === "admin" ? <DashboardLayout /> : <Unauthorized />
        }
      >
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/dashboard/users" element={<Users />} />
        <Route path="/dashboard/product" element={<Product />} />
        <Route path="/dashboard/category" element={<Category />} />
        <Route path="/dashboard/category/edit/:id" element={<EditCegory />} />
        <Route path="/dashboard/product/edit/:id" element={<EditProduct />} />
        <Route path="/dashboard/product/images/:id" element={<EditViewImages />} />
        <Route path="/dashboard/orders" element={<Orders />} />
        <Route path="/dashboard/order_info/:id" element={<Orderdetails />} />
      </Route>

      <Route path="/store" element={<Store />} />
      <Route path="/product/details/:id" element={<ProductDetails />} />
      <Route path="/contactus" element={<ContactUs />} />
      <Route path="/aboutus" element={<AboutUs />} />
      <Route path="/unauthorized" element={<Unauthorized />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

export default AppRoutes;
