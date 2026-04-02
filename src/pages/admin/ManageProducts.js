import React, { useEffect, useState } from "react";
import api from "../../api/api";

// đặt trên cùng file ManageProducts.js
const getImageSrc = (url) => {
  if (!url) return "/images/placeholder.png"; // placeholder trong React (public/images)
  if (url.startsWith("http")) return url; // nếu sau này backend trả full URL
  return `http://localhost:8080${url}`; // url đang là "/images/xxx"
};

export default function ManageProducts() {
  const [products, setProducts] = useState([]);
  const [brands, setBrands] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [form, setForm] = useState({
    nameProduct: "",
    descriptionProduct: "",
    priceProduct: 0,
    quantity: 0,          // 👈 thêm quantity vào form
    imageUrl: "",
    brandId: "",
    categoryId: "",
  });
  const [editingId, setEditingId] = useState(null);
  const [selectedFile, setSelectedFile] = useState(null);

  useEffect(() => {
    const loadAll = async () => {
      setLoading(true);
      await Promise.all([fetchProducts(), fetchBrands(), fetchCategories()]);
      setLoading(false);
    };
    loadAll();
  }, []);

  const fetchProducts = async () => {
    try {
      const res = await api.get("/products");
      setProducts(res.data || []);
    } catch (err) {
      console.error(err);
      setError("Không thể tải sản phẩm");
    }
  };

  const fetchBrands = async () => {
    try {
      const res = await api.get("/brands");
      setBrands(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchCategories = async () => {
    try {
      const res = await api.get("/categories");
      setCategories(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleFileChange = (e) => setSelectedFile(e.target.files[0]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      let imageUrl = form.imageUrl;

      if (selectedFile) {
        const data = new FormData();
        data.append("file", selectedFile);
        const res = await api.post("/products/upload", data, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        imageUrl = res.data;
      }

      const payload = {
        nameProduct: form.nameProduct,
        descriptionProduct: form.descriptionProduct,
        priceProduct: form.priceProduct,
        quantity: form.quantity, // 👈 gửi quantity lên backend
        imageUrl,
        brandId: form.brandId || null,
        category: form.categoryId ? { id: form.categoryId } : null,
      };

      if (editingId) {
        await api.put(`/products/${editingId}`, payload);
      } else {
        await api.post("/products", payload);
      }

      // reset form
      setForm({
        nameProduct: "",
        descriptionProduct: "",
        priceProduct: 0,
        quantity: 0,
        imageUrl: "",
        brandId: "",
        categoryId: "",
      });
      setSelectedFile(null);
      setEditingId(null);
      fetchProducts();
    } catch (err) {
      console.error(
        "Upload / Save product error:",
        err.response?.data || err.message || err
      );
      alert("❌ Lưu sản phẩm thất bại!");
    }
  };

  const handleEdit = (p) => {
    setEditingId(p.id);
    setForm({
      nameProduct: p.nameProduct || "",
      descriptionProduct: p.descriptionProduct || "",
      priceProduct: p.priceProduct || 0,
      quantity: p.quantity ?? 0, // 👈 load quantity từ sản phẩm
      imageUrl: p.imageUrl || "",
      brandId: p.brandId || "",
      categoryId: p.category?.id || "",
    });
    setSelectedFile(null);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Bạn có chắc muốn xóa sản phẩm này?")) return;
    try {
      await api.delete(`/products/${id}`);
      fetchProducts();
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    console.log("Products:", products);
  }, [products]);

  if (loading)
    return (
      <div className="text-center mt-10 animate-pulse">Đang tải dữ liệu...</div>
    );
  if (error)
    return (
      <div className="text-center mt-10 text-red-500 font-semibold">
        {error}
      </div>
    );

  return (
    <div className="p-6 max-w-7xl mx-auto bg-white shadow rounded-lg">
      <h1 className="text-2xl font-bold mb-6">🛠️ Quản lý sản phẩm</h1>

      {/* FORM THÊM / SỬA */}
      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-3 gap-4 mb-6 bg-gray-50 p-4 rounded-lg"
      >
        <input
          name="nameProduct"
          value={form.nameProduct}
          onChange={handleChange}
          placeholder="Tên sản phẩm"
          className="border p-2 rounded"
          required
        />
        <input
          name="descriptionProduct"
          value={form.descriptionProduct}
          onChange={handleChange}
          placeholder="Mô tả"
          className="border p-2 rounded"
        />
        <input
          name="priceProduct"
          type="number"
          value={form.priceProduct}
          onChange={handleChange}
          placeholder="Giá"
          className="border p-2 rounded"
          required
        />

        {/* 👇 Input số lượng */}
        <input
          name="quantity"
          type="number"
          min="0"
          value={form.quantity}
          onChange={handleChange}
          placeholder="Số lượng"
          className="border p-2 rounded"
          required
        />

        <input
          type="file"
          onChange={handleFileChange}
          className="border p-2 rounded col-span-1"
        />

        <select
          name="brandId"
          value={form.brandId}
          onChange={handleChange}
          className="border p-2 rounded"
        >
          <option value="">-- Thương hiệu --</option>
          {brands.map((b) => (
            <option key={b.id} value={b.id}>
              {b.name}
            </option>
          ))}
        </select>

        <select
          name="categoryId"
          value={form.categoryId}
          onChange={handleChange}
          className="border p-2 rounded"
        >
          <option value="">-- Danh mục --</option>
          {categories.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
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
                  nameProduct: "",
                  descriptionProduct: "",
                  priceProduct: 0,
                  quantity: 0,
                  imageUrl: "",
                  brandId: "",
                  categoryId: "",
                });
                setSelectedFile(null);
              }}
              className="bg-gray-400 text-white px-4 py-2 rounded hover:bg-gray-500"
            >
              Hủy
            </button>
          )}
        </div>
      </form>

      {/* BẢNG SẢN PHẨM */}
      <div className="overflow-x-auto">
        <table className="w-full border">
          <thead className="bg-gray-100">
            <tr>
              <th className="border p-2 text-center">ID</th>
              <th className="border p-2 text-left">Tên sản phẩm</th>
              <th className="border p-2 text-left">Mô tả</th>
              <th className="border p-2 text-center">Giá</th>
              <th className="border p-2 text-center">Số lượng</th> {/* 👈 cột quantity */}
              <th className="border p-2 text-left">Thương hiệu</th>
              <th className="border p-2 text-left">Danh mục</th>
              <th className="border p-2 text-center">Ảnh</th>
              <th className="border p-2 text-center">Hành động</th>
            </tr>
          </thead>
          <tbody>
            {products.length === 0 ? (
              <tr>
                <td
                  colSpan="9"
                  className="text-center p-3 text-gray-500"
                >
                  Không có sản phẩm nào
                </td>
              </tr>
            ) : (
              products.map((p) => (
                <tr key={p.id} className="hover:bg-gray-50">
                  <td className="border p-2 text-center">{p.id}</td>
                  <td className="border p-2">{p.nameProduct}</td>
                  <td className="border p-2">{p.descriptionProduct}</td>
                  <td className="border p-2 text-center">
                    {(p.priceProduct || 0).toLocaleString()}₫
                  </td>
                  <td className="border p-2 text-center">
                    {p.quantity ?? 0} {/* 👈 hiển thị số lượng */}
                  </td>
                  <td className="border p-2">{p.brandName || "-"}</td>
                  <td className="border p-2">{p.category?.name || "-"}</td>
                  <td className="border p-2 text-center">
                    <img
                      src={getImageSrc(p.imageUrl)}
                      alt={p.nameProduct}
                      className="w-24 h-24 object-cover rounded mx-auto"
                    />
                  </td>

                  <td className="border p-2 text-center">
                    <button
                      onClick={() => handleEdit(p)}
                      className="text-blue-600 hover:underline mr-2"
                    >
                      Sửa
                    </button>
                    <button
                      onClick={() => handleDelete(p.id)}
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
    </div>
  );
}
