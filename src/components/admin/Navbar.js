import React from "react";
import { Link, useNavigate } from "react-router-dom";

export default function AdminNavbar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <nav className="bg-gray-900 text-white shadow-md fixed w-full z-10">
      <div className="container mx-auto flex justify-between items-center p-4">
        <Link to="/admin/dashboard" className="text-2xl font-bold">
          Bảng Admin
        </Link>

        <div className="space-x-6">
          <Link to="/admin/dashboard" className="hover:text-gray-300">Thống kê</Link>
          <Link to="/admin/products" className="hover:text-gray-300">Sản phẩm</Link>
          <Link to="/admin/orders" className="hover:text-gray-300">Đặt hàng</Link>
          <Link to="/admin/users" className="hover:text-gray-300">Người dùng</Link>
          <Link to="/admin/categories" className="hover:text-gray-300">Loại sản phẩm</Link>
          <Link to="/admin/brands" className="hover:text-gray-300">Thương hiệu</Link>
          <button
            onClick={handleLogout}
            className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
          >
            Đăng Xuất
          </button>
        </div>
      </div>
    </nav>
  );
}
