import React, { useEffect, useState } from "react";
import api from "../../api/api";

const statusLabel = (status) => {
  switch (status) {
    case "PENDING":
      return "Chờ xử lý";
    case "PAID":
      return "Đã thanh toán";
    case "FAILED":
      return "Thanh toán lỗi";
    case "SHIPPED":
      return "Đang giao";
    case "DELIVERED":
      return "Đã giao";
    case "CANCELLED":
      return "Đã hủy";
    default:
      return status || "—";
  }
};

const statusClass = (status) => {
  switch (status) {
    case "PENDING":
      return "bg-yellow-100 text-yellow-700";
    case "PAID":
      return "bg-green-100 text-green-700";
    case "FAILED":
      return "bg-red-100 text-red-700";
    case "SHIPPED":
      return "bg-blue-100 text-blue-700";
    case "DELIVERED":
      return "bg-emerald-100 text-emerald-700";
    case "CANCELLED":
      return "bg-gray-200 text-gray-700";
    default:
      return "bg-gray-100 text-gray-700";
  }
};

const ManageOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedOrder, setSelectedOrder] = useState(null);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      // Dùng api chung (tự gắn Authorization)
      const res = await api.get("/orders");
      setOrders(res.data || []);
    } catch (error) {
      console.error("Lỗi tải danh sách đơn hàng:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Bạn có chắc muốn xóa đơn hàng này?")) return;
    try {
      await api.delete(`/orders/${id}`);
      setOrders((prev) => prev.filter((o) => o.id !== id));
    } catch (error) {
      console.error("Lỗi xóa đơn hàng:", error);
      alert("Xóa đơn hàng thất bại");
    }
  };

  const handleStatusChange = async (id, newStatus) => {
    try {
      // Chỉ gửi status là đủ, backend chỉ update nếu field != null
      await api.put(`/orders/${id}`, { status: newStatus });
      setOrders((prev) =>
        prev.map((o) => (o.id === id ? { ...o, status: newStatus } : o))
      );

      // Nếu đang mở modal đơn hàng đó thì update luôn
      setSelectedOrder((prev) =>
        prev && prev.id === id ? { ...prev, status: newStatus } : prev
      );
    } catch (error) {
      console.error("Lỗi cập nhật trạng thái:", error);
      alert("Cập nhật trạng thái thất bại");
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  if (loading) return <p className="p-6">Đang tải dữ liệu...</p>;

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Quản lý đơn hàng</h2>

      {orders.length === 0 ? (
        <p>Không có đơn hàng nào.</p>
      ) : (
        <div className="overflow-x-auto bg-white shadow rounded-lg">
          <table className="w-full border-collapse">
            <thead className="bg-gray-100">
              <tr>
                <th className="border p-2">ID</th>
                <th className="border p-2">Khách hàng</th>
                <th className="border p-2">Ngày đặt</th>
                <th className="border p-2">Tổng tiền</th>
                <th className="border p-2">Trạng thái</th>
                <th className="border p-2">Hành động</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order.id} className="hover:bg-gray-50">
                  <td className="border p-2 text-center">{order.id}</td>
                  <td className="border p-2">
                    {order.user?.name ||
                      order.user?.username ||
                      order.customerName ||
                      "Khách hàng"}
                  </td>
                  <td className="border p-2">
                    {order.orderDate
                      ? new Date(order.orderDate).toLocaleString("vi-VN")
                      : "—"}
                  </td>
                  <td className="border p-2 text-right">
                    {(order.totalPrice || 0).toLocaleString()}₫
                  </td>
                  <td className="border p-2 text-center">
                    <span
                      className={
                        "inline-block px-2 py-1 text-xs rounded font-semibold " +
                        statusClass(order.status)
                      }
                    >
                      {statusLabel(order.status)}
                    </span>
                  </td>
                  <td className="border p-2 text-center space-x-2">
                    <select
                      value={order.status || "PENDING"}
                      onChange={(e) =>
                        handleStatusChange(order.id, e.target.value)
                      }
                      className="border p-1 rounded text-sm"
                    >
                      <option value="PENDING">Chờ xử lý</option>
                      <option value="PAID">Đã thanh toán</option>
                      <option value="FAILED">Thanh toán lỗi</option>
                      <option value="SHIPPED">Đang giao</option>
                      <option value="DELIVERED">Đã giao</option>
                      <option value="CANCELLED">Đã hủy</option>
                    </select>

                    <button
                      onClick={() => setSelectedOrder(order)}
                      className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600 text-sm"
                    >
                      Xem
                    </button>
                    <button
                      onClick={() => handleDelete(order.id)}
                      className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 text-sm"
                    >
                      Xóa
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Modal chi tiết đơn hàng */}
      {selectedOrder && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
          <div className="bg-white p-6 rounded-lg shadow-lg w-11/12 max-w-3xl relative max-h-[80vh] overflow-y-auto">
            <h3 className="text-xl font-bold mb-4">
              Chi tiết đơn hàng #{selectedOrder.id}
            </h3>

            <div className="space-y-1 text-sm">
              <p>
                <strong>Khách hàng:</strong>{" "}
                {selectedOrder.user?.name ||
                  selectedOrder.user?.username ||
                  selectedOrder.customerName ||
                  "—"}
              </p>
              <p>
                <strong>Ngày đặt:</strong>{" "}
                {selectedOrder.orderDate
                  ? new Date(selectedOrder.orderDate).toLocaleString("vi-VN")
                  : "—"}
              </p>
              <p>
                <strong>Trạng thái:</strong>{" "}
                <span
                  className={
                    "inline-block px-2 py-1 text-xs rounded font-semibold " +
                    statusClass(selectedOrder.status)
                  }
                >
                  {statusLabel(selectedOrder.status)}
                </span>
              </p>
            </div>

            <h4 className="mt-4 mb-2 font-semibold">Sản phẩm trong đơn</h4>
            <table className="w-full border-collapse border text-sm">
              <thead className="bg-gray-100">
                <tr>
                  <th className="border p-2">Mã SP</th>
                  <th className="border p-2">Tên sản phẩm</th>
                  <th className="border p-2">Số lượng</th>
                  <th className="border p-2">Giá</th>
                  <th className="border p-2">Thành tiền</th>
                </tr>
              </thead>
              <tbody>
                {(selectedOrder.items || []).map((item, index) => (
                  <tr key={index}>
                    <td className="border p-2 text-center">{item.productId}</td>
                    <td className="border p-2">
                      {item.productName || "—"}
                    </td>
                    <td className="border p-2 text-center">
                      {item.quantity}
                    </td>
                    <td className="border p-2 text-right">
                      {(item.price || 0).toLocaleString()}₫
                    </td>
                    <td className="border p-2 text-right">
                      {((item.price || 0) * item.quantity).toLocaleString()}₫
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            <p className="mt-4 text-right text-lg font-semibold">
              Tổng tiền:{" "}
              <span className="text-green-600">
                {(selectedOrder.totalPrice || 0).toLocaleString()}₫
              </span>
            </p>

            <div className="mt-6 text-right">
              <button
                onClick={() => setSelectedOrder(null)}
                className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600"
              >
                Đóng
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ManageOrders;
