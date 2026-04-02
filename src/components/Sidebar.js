// Sidebar.js
import { Link } from "react-router-dom";

export default function Sidebar() {
  return (
    <div className="w-64 h-screen bg-gray-800 text-white p-4">
      <h2 className="text-2xl font-bold mb-6">Bảng Admin</h2>
      <ul className="space-y-3">
        <li><Link to="/admin/dashboard">🏠 Thống kê</Link></li>
        <li><Link to="/admin/products">📦 Sản phẩm</Link></li>
        <li><Link to="/admin/orders">🧾 Orders</Link></li>
        <li><Link to="/admin/users">👥 Người dùng</Link></li>
      </ul>
    </div>
  );
}
