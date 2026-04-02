// src/pages/user/ProductDetail.js
import React, { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import api from "../../api/api";

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // build URL ảnh đúng sang backend 8080
  const getImageSrc = (url) => {
    if (!url) return "/images/placeholder.png"; // public/images/placeholder.png
    if (url.startsWith("http")) return url;
    return `http://localhost:8080${url}`;       // "/images/xxx.png"
  };

  const addToCart = async () => {
    try {
      const token = localStorage.getItem("token");
      if (!token) {
        alert("⚠️ Bạn cần đăng nhập trước khi thêm vào giỏ hàng");
        return;
      }

      await api.post(
        "/cart/add",
        null,
        {
          params: { productId: product.id, quantity: 1 },
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      alert(`🛒 Đã thêm "${product.nameProduct}" vào giỏ hàng!`);
    } catch (err) {
      console.error("Lỗi khi thêm giỏ hàng:", err.response?.data || err);
      alert("❌ Thêm giỏ hàng thất bại");
    }
  };

  useEffect(() => {
    const fetchDetail = async () => {
      setLoading(true);
      try {
        const res = await api.get(`/products/${id}`);
        setProduct(res.data);
      } catch (err) {
        console.error("Lỗi khi tải chi tiết sản phẩm:", err);
        setError("Không tìm thấy sản phẩm.");
      } finally {
        setLoading(false);
      }
    };

    fetchDetail();
  }, [id]);

  if (loading) {
    return (
      <div className="pt-24 text-center animate-pulse">
        Đang tải chi tiết sản phẩm...
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="pt-24 text-center">
        <p className="text-red-500 mb-4">{error || "Không tìm thấy sản phẩm"}</p>
        <button
          onClick={() => navigate(-1)}
          className="text-blue-600 hover:underline"
        >
          ← Quay lại
        </button>
      </div>
    );
  }

  return (
    <div className="pt-24 max-w-5xl mx-auto px-4">
      <button
        onClick={() => navigate(-1)}
        className="text-blue-600 hover:underline mb-4"
      >
        ← Quay lại
      </button>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 bg-white p-6 rounded-xl shadow">
        {/* Ảnh */}
        <div>
          <img
            src={getImageSrc(product.imageUrl)}
            alt={product.nameProduct}
            className="w-full h-80 object-cover rounded-lg"
          />
        </div>

        {/* Thông tin */}
        <div className="flex flex-col">
          <h1 className="text-2xl font-bold mb-2">{product.nameProduct}</h1>

          <p className="text-gray-500 mb-2">
            Thương hiệu:{" "}
            <span className="font-semibold">
              {product.brandName || "Đang cập nhật"}
            </span>
          </p>

          <p className="text-gray-500 mb-2">
            Danh mục:{" "}
            <span className="font-semibold">
              {product.category?.name || "Đang cập nhật"}
            </span>
          </p>

          <p className="text-justify mb-4">
            {product.descriptionProduct || "Chưa có mô tả cho sản phẩm này."}
          </p>

          <p className="text-2xl font-bold text-blue-600 mb-4">
            {(product.priceProduct || 0).toLocaleString()} ₫
          </p>

          <div className="mt-auto flex gap-3">
            <button
              onClick={addToCart}
              className="bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded-lg font-medium"
            >
              + Thêm vào giỏ
            </button>

            <Link
              to="/products"
              className="border border-gray-400 px-5 py-2 rounded-lg text-gray-700 hover:bg-gray-100"
            >
              Xem thêm sản phẩm
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
