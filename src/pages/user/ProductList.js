import React, { useEffect, useState } from "react";
import api from "../../api/api";
import { Link } from "react-router-dom";
import { useCart } from "../../context/CartContext"; // Thêm dòng này

export default function ProductList() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState("");
  
  const { addToCart: addToCartContext } = useCart(); // Lấy hàm từ Context

  const filteredProducts = products.filter(p =>
    p.nameProduct?.toLowerCase().includes(search.toLowerCase())
  );

  const getImageSrc = (url) => {
    if (!url) return "/images/placeholder.png";
    if (url.startsWith("http")) return url;
    return `http://localhost:8080${url}`;
  };

  const addToCart = async (product) => {
    try {
      const token = localStorage.getItem("token");
      if (!token) {
        alert("⚠️ Bạn cần đăng nhập trước khi thêm giỏ hàng");
        return;
      }

      // 1. Gửi API lên Backend
      await api.post("/cart/add", null, {
        params: { productId: product.id, quantity: 1 },
        headers: { Authorization: `Bearer ${token}` },
      });

      // 2. Cập nhật UI (Mapping các biến của bạn cho khớp với Cart.js)
      addToCartContext({
        id: product.id,
        name: product.nameProduct,
        price: product.priceProduct,
        pricesale: product.pricesaleProduct || 0,
        thumbnail: product.imageUrl
      });

      alert(`🛒 Đã thêm "${product.nameProduct}" vào giỏ hàng!`);
    } catch (err) {
      console.error("Lỗi khi thêm giỏ hàng:", err.response?.data || err);
      alert("❌ Thêm giỏ hàng thất bại");
    }
  };

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const res = await api.get("/products");
        const data = res.data;
        const items = Array.isArray(data) ? data : data._embedded?.productDTOList;
        setProducts(Array.isArray(items) ? items : []);
      } catch (err) {
        setError("Không thể tải sản phẩm từ máy chủ.");
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  if (loading) return <div className="text-center mt-10 animate-pulse">Đang tải sản phẩm...</div>;
  if (error) return <div className="text-center mt-10 text-red-500 font-semibold">{error}</div>;

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <h1 className="text-4xl font-extrabold text-center mb-10">🛍️ Danh sách sản phẩm</h1>
      <input
        type="text"
        placeholder="🔍 Tìm sản phẩm..."
        className="w-full max-w-md mx-auto block mb-10 p-2 border rounded-lg shadow"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {filteredProducts.map((p) => (
          <div key={p.id} className="bg-white border rounded-xl shadow-md flex flex-col">
            <Link to={`/product/${p.id}`}>
              <img src={getImageSrc(p.imageUrl)} alt={p.nameProduct} className="w-full h-52 object-cover rounded-t-xl cursor-pointer hover:opacity-90 transition" />
            </Link>
            <div className="p-4 flex flex-col flex-grow">
              <h2 className="text-lg font-semibold">{p.nameProduct}</h2>
              <p className="text-gray-500 line-clamp-2">{p.descriptionProduct || "Không có mô tả"}</p>
              <p className="text-blue-600 font-bold">{(p.priceProduct || 0).toLocaleString()}₫</p>
              <button onClick={() => addToCart(p)} className="mt-auto bg-green-600 hover:bg-green-700 text-white py-2 rounded-lg font-medium">+ Thêm vào giỏ</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}