import React, { useCallback, useEffect, useState } from "react";
import axios from "axios";

const API_URL = "http://localhost:8080/api/categories";

const ManageCategory = () => {
  const [categories, setCategories] = useState([]);
  const [name, setName] = useState("");
  const [editingId, setEditingId] = useState(null);

  const token = localStorage.getItem("token");

  // ✅ Dùng useCallback để tránh ESLint warning
  const fetchCategories = useCallback(async () => {
    try {
      const res = await axios.get(API_URL, {
        headers: { Authorization: `Bearer ${token}` },
      });
      console.log("📦 API categories:", res.data);
      setCategories(res.data);
    } catch (err) {
      console.error("❌ Lỗi tải danh mục:", err);
    }
  }, [token]);

  useEffect(() => {
    fetchCategories();
  }, [fetchCategories]); // ✅ thêm dependency đúng chuẩn

  // ✅ Thêm / cập nhật danh mục
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await axios.put(
          `${API_URL}/${editingId}`,
          { name },
          { headers: { Authorization: `Bearer ${token}` } }
        );
      } else {
        await axios.post(
          API_URL,
          { name },
          { headers: { Authorization: `Bearer ${token}` } }
        );
      }
      setName("");
      setEditingId(null);
      fetchCategories();
    } catch (err) {
      console.error("❌ Lỗi lưu danh mục:", err);
    }
  };

  // ✅ Xóa danh mục
  const handleDelete = async (id) => {
    if (window.confirm("Bạn có chắc muốn xóa danh mục này?")) {
      try {
        await axios.delete(`${API_URL}/${id}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        fetchCategories();
      } catch (err) {
        console.error("❌ Lỗi xóa danh mục:", err);
      }
    }
  };

  const handleEdit = (category) => {
    setEditingId(category.id);
    setName(category.name);
  };

  return (
    <div className="p-6 max-w-4xl mx-auto bg-white shadow rounded-lg">
      <h1 className="text-2xl font-bold mb-6">📁 Quản lý danh mục</h1>

      <form onSubmit={handleSubmit} className="flex gap-3 mb-6">
        <input
          type="text"
          placeholder="Tên danh mục..."
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="border p-2 rounded flex-1"
          required
        />
        <button
          type="submit"
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
        >
          {editingId ? "💾 Cập nhật" : "➕ Thêm"}
        </button>
        {editingId && (
          <button
            type="button"
            onClick={() => {
              setEditingId(null);
              setName("");
            }}
            className="bg-gray-400 text-white px-3 py-2 rounded hover:bg-gray-500"
          >
            Hủy
          </button>
        )}
      </form>

      <table className="w-full border">
        <thead className="bg-gray-100">
          <tr>
            <th className="border p-2 text-left">ID</th>
            <th className="border p-2 text-left">Tên danh mục</th>
            <th className="border p-2 text-center">Hành động</th>
          </tr>
        </thead>
        <tbody>
          {categories.length === 0 ? (
            <tr>
              <td colSpan="3" className="text-center p-3 text-gray-500">
                Không có danh mục nào
              </td>
            </tr>
          ) : (
            categories.map((c) => (
              <tr key={c.id} className="hover:bg-gray-50">
                <td className="border p-2">{c.id}</td>
                <td className="border p-2">{c.name}</td>
                <td className="border p-2 text-center">
                  <button
                    onClick={() => handleEdit(c)}
                    className="text-blue-600 hover:underline mr-3"
                  >
                    Sửa
                  </button>
                  <button
                    onClick={() => handleDelete(c.id)}
                    className="text-red-600 hover:underline"
                  >
                    Xóa
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default ManageCategory;
