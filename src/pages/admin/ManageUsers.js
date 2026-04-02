import React, { useEffect, useState } from "react";
import api from "../../api/api";

const ManageUser = () => {
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState({
    username: "",
    name: "",
    email: "",
    password: "",
    address: "",
    phoneNumber: "",
    dateOfBirth: "",
    role: "ROLE_USER",
  });
  const [editingId, setEditingId] = useState(null);
  const token = localStorage.getItem("token");

  // 🔹 Lấy danh sách user
  const fetchUsers = async () => {
    try {
      const res = await api.get("/users", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setUsers(res.data);
    } catch (err) {
      console.error("❌ Lỗi tải user:", err.response?.data || err.message);
    }
  };

  useEffect(() => {
    const fetch = async () => await fetchUsers();
    fetch();
  }, []);

  // 🔹 Xử lý input change
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // 🔹 Thêm hoặc cập nhật user
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editingId) {
        // PUT update user
        const updateData = { ...form };
        delete updateData.password; // không gửi password khi update

        await api.put(`/users/${editingId}`, updateData, {
          headers: { Authorization: `Bearer ${token}` },
        });

        console.log("✅ Cập nhật user thành công!");
      } else {
        // POST thêm mới
        const url =
          form.role === "ROLE_ADMIN"
            ? "/users/register-admin"
            : "/users/register";

        await api.post(url, form, {
          headers: form.role === "ROLE_ADMIN"
            ? { Authorization: `Bearer ${token}` } // admin mới cần token
            : {},
        });

        console.log("✅ Thêm user thành công!");
      }

      // Reset form & reload
      setForm({
        username: "",
        name: "",
        email: "",
        password: "",
        address: "",
        phoneNumber: "",
        dateOfBirth: "",
        role: "ROLE_USER",
      });
      setEditingId(null);
      fetchUsers();
    } catch (err) {
      console.error("❌ Lỗi lưu user:", err.response?.data || err.message);
    }
  };

  // 🔹 Xóa user
  const handleDelete = async (id) => {
    if (window.confirm("Bạn có chắc muốn xóa người dùng này?")) {
      try {
        await api.delete(`/users/${id}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        console.log("🗑️ Xóa user thành công!");
        fetchUsers();
      } catch (err) {
        console.error("❌ Lỗi xóa user:", err.response?.data || err.message);
      }
    }
  };

  // 🔹 Chỉnh sửa
  const handleEdit = (user) => {
    setEditingId(user.id);
    setForm({
      username: user.username || "",
      name: user.name || "",
      email: user.email || "",
      address: user.address || "",
      phoneNumber: user.phoneNumber || "",
      dateOfBirth: user.dateOfBirth || "",
      role: user.role || "ROLE_USER",
      password: "",
    });
  };

  return (
    <div className="p-6 max-w-6xl mx-auto bg-white shadow rounded-lg">
      <h1 className="text-2xl font-bold mb-6">👤 Quản lý người dùng</h1>

      {/* Form thêm/sửa */}
      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-3 gap-4 mb-6 bg-gray-50 p-4 rounded-lg"
      >
        <input
          name="username"
          value={form.username}
          onChange={handleChange}
          placeholder="Tên đăng nhập"
          className="border p-2 rounded"
          required
        />
        <input
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Họ và tên"
          className="border p-2 rounded"
        />
        <input
          name="email"
          type="email"
          value={form.email}
          onChange={handleChange}
          placeholder="Email"
          className="border p-2 rounded"
          required
        />
        {!editingId && (
          <input
            name="password"
            type="password"
            value={form.password}
            onChange={handleChange}
            placeholder="Mật khẩu"
            className="border p-2 rounded"
            required
          />
        )}
        <input
          name="address"
          value={form.address}
          onChange={handleChange}
          placeholder="Địa chỉ"
          className="border p-2 rounded"
        />
        <input
          name="phoneNumber"
          value={form.phoneNumber}
          onChange={handleChange}
          placeholder="Số điện thoại"
          className="border p-2 rounded"
        />
        <input
          name="dateOfBirth"
          type="date"
          value={form.dateOfBirth}
          onChange={handleChange}
          className="border p-2 rounded"
        />
        <select
          name="role"
          value={form.role}
          onChange={handleChange}
          className="border p-2 rounded"
        >
          <option value="ROLE_USER">Người dùng</option>
          <option value="ROLE_ADMIN">Quản trị viên</option>
        </select>

        <div className="col-span-3 flex gap-3">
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
                setForm({
                  username: "",
                  name: "",
                  email: "",
                  password: "",
                  address: "",
                  phoneNumber: "",
                  dateOfBirth: "",
                  role: "ROLE_USER",
                });
              }}
              className="bg-gray-400 text-white px-4 py-2 rounded hover:bg-gray-500"
            >
              Hủy
            </button>
          )}
        </div>
      </form>

      {/* Bảng danh sách user */}
      <table className="w-full border">
        <thead className="bg-gray-100">
          <tr>
            <th className="border p-2 text-center">ID</th>
            <th className="border p-2 text-left">Tên đăng nhập</th>
            <th className="border p-2 text-left">Họ tên</th>
            <th className="border p-2 text-left">Email</th>
            <th className="border p-2 text-left">Địa chỉ</th>
            <th className="border p-2 text-left">SĐT</th>
            <th className="border p-2 text-center">Ngày sinh</th>
            <th className="border p-2 text-center">Role</th>
            <th className="border p-2 text-center">Tạo lúc</th>
            <th className="border p-2 text-center">Cập nhật</th>
            <th className="border p-2 text-center">Hành động</th>
          </tr>
        </thead>
        <tbody>
          {users.length === 0 ? (
            <tr>
              <td colSpan="11" className="text-center p-3 text-gray-500">
                Không có người dùng nào
              </td>
            </tr>
          ) : (
            users.map((u) => (
              <tr key={u.id} className="hover:bg-gray-50">
                <td className="border p-2 text-center">{u.id}</td>
                <td className="border p-2">{u.username}</td>
                <td className="border p-2">{u.name || "-"}</td>
                <td className="border p-2">{u.email}</td>
                <td className="border p-2">{u.address || "-"}</td>
                <td className="border p-2">{u.phoneNumber || "-"}</td>
                <td className="border p-2 text-center">{u.dateOfBirth || "-"}</td>
                <td className="border p-2 text-center">
                  {u.role === "ROLE_ADMIN" ? "Admin" : "User"}
                </td>
                <td className="border p-2 text-center">
                  {u.createdAt?.slice(0, 19).replace("T", " ")}
                </td>
                <td className="border p-2 text-center">
                  {u.updatedAt?.slice(0, 19).replace("T", " ")}
                </td>
                <td className="border p-2 text-center">
                  <button
                    onClick={() => handleEdit(u)}
                    className="text-blue-600 hover:underline mr-3"
                  >
                    Sửa
                  </button>
                  <button
                    onClick={() => handleDelete(u.id)}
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

export default ManageUser;
