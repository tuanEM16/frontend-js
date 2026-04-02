import { useEffect, useState } from "react";
import api from '../../api/api';



export default function Dashboard() {
  const [stats, setStats] = useState({
    products: 0,
    categories: 0,
    users: 0,
    orders: 0,
  });

const [loading, setLoading] = useState(true);
const [error, setError] = useState(null);

useEffect(() => {
  const fetchDashboardData = async () => {
    try {
      const response = await api.get("/dashboard");
      setStats(response.data);
    } catch (error) {
      console.error("Lỗi khi gọi API Dashboard:", error);
      setError("Không tải được dữ liệu thống kê");
    } finally {
      setLoading(false);
    }
  };
  fetchDashboardData();
}, []);

if (loading) return <p className="p-4">Đang tải thống kê...</p>;
if (error) return <p className="p-4 text-red-500">{error}</p>;


  return (
    <div className="grid grid-cols-4 gap-4">
      <div className="bg-white p-6 rounded shadow">
        <h2 className="text-lg font-semibold text-gray-700">Sản phẩm</h2>
        <p className="text-3xl font-bold mt-2 text-blue-600">{stats.products}</p>
      </div>
      <div className="bg-white p-6 rounded shadow">
        <h2 className="text-lg font-semibold text-gray-700">Danh mục</h2>
        <p className="text-3xl font-bold mt-2 text-green-600">{stats.categories}</p>
      </div>
      <div className="bg-white p-6 rounded shadow">
        <h2 className="text-lg font-semibold text-gray-700">Người dùng</h2>
        <p className="text-3xl font-bold mt-2 text-orange-600">{stats.users}</p>
      </div>
      <div className="bg-white p-6 rounded shadow">
        <h2 className="text-lg font-semibold text-gray-700">Đơn hàng</h2>
        <p className="text-3xl font-bold mt-2 text-purple-600">{stats.orders}</p>
      </div>
    </div>
  );
}
