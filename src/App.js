import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import PrivateRoute from "./routes/PrivateRoute";

// USER
import UserNavbar from "./components/user/Navbar";
import Home from "./pages/user/Home";
import ProductList from "./pages/user/ProductList";
import Cart from "./pages/user/Cart";
import Login from "./pages/user/Login";
import Register from "./pages/user/Register";
import ProductDetail from "./pages/user/ProductDetail";
import PaymentReturn from "./pages/payment/payment-return";

// test hateoas
import TestHateoas from "./pages/user/TestHateoas";

// ADMIN
import AdminNavbar from "./components/admin/Navbar";
import Dashboard from "./pages/admin/Dashboard";
import ManageProducts from "./pages/admin/ManageProducts";
import ManageOrders from "./pages/admin/ManageOrders";
import ManageUsers from "./pages/admin/ManageUsers";
import ManageCategory from "./pages/admin/ManageCategory";
import ManageBrand from "./pages/admin/ManageBrands";

export default function App() {
  return (
    <Router>
      <Routes>
        {/* USER SITE */}
        <Route
          path="/*"
          element={
            <>
              <UserNavbar />
              <div className="pt-20">
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/products" element={<ProductList />} />
                  <Route path="/cart" element={<Cart />} />
                  <Route path="/login" element={<Login />} />
                  <Route path="/register" element={<Register />} />
                  <Route path="/test-hateoas" element={<TestHateoas />} />
                  <Route path="/product/:id" element={<ProductDetail />} />
                  <Route path="/payment/payment-return" element={<PaymentReturn />} />

                </Routes>
              </div>
            </>
          }
        />

        {/* ADMIN SITE (protected) */}
        <Route
          path="/admin/*"
          element={
            <PrivateRoute role="admin">
              <>
                <AdminNavbar />
                <div className="pt-20">
                  <Routes>
                    <Route path="dashboard" element={<Dashboard />} />
                    <Route path="products" element={<ManageProducts />} />
                    <Route path="orders" element={<ManageOrders />} />
                    <Route path="users" element={<ManageUsers />} />
                    <Route path="categories" element={<ManageCategory />} />
                    <Route path="brands" element={<ManageBrand />} />

                  </Routes>
                </div>
              </>
            </PrivateRoute>
          }
        />
      </Routes>
    </Router>
  );
}
