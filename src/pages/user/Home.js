import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../api/api";

export default function Home() {
  const [products, setProducts] = useState([]);

  // helper build URL ảnh đúng sang backend 8080
const getImageSrc = (url) => {
  if (!url) return "/images/placeholder.png";
  if (url.startsWith("http")) return url;
  return `http://localhost:8080${url}`;
};

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await api.get("/products");

        // handle cả array thuần và HAL _embedded
        const data = res.data;
        const items = Array.isArray(data)
          ? data
          : data._embedded?.productDTOList;

        setProducts(Array.isArray(items) ? items : []);
      } catch (error) {
        console.error("Lỗi khi tải sản phẩm:", error);
      }
    };
    fetchProducts();
  }, []);

  // 🔥 Sản phẩm nổi bật: giá > 500000
  const featuredProducts = products.filter(
    (p) => (p.priceProduct || 0) > 500000
  );

  return (
    <div className="pt-20">
      {/* Banner */}
      <section
        className="bg-cover bg-center text-white text-center py-32 px-4"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1593642532744-d377ab507dc8?auto=format&fit=crop&w=1400&q=80')",
        }}
      >
        <div className="bg-black bg-opacity-50 p-8 rounded-lg inline-block">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-yellow-400">Cửa hàng Quạt Điện</span>
          </h1>
          <p className="text-lg md:text-xl mb-6">
            Mua sắm các loại quạt mát chất lượng với giá ưu đãi!
          </p>
          <Link
            to="/products"
            className="bg-yellow-500 hover:bg-yellow-600 text-black font-semibold px-6 py-3 rounded-lg transition"
          >
            Khám Phá Ngay
          </Link>
        </div>
      </section>

      {/* Sản phẩm nổi bật */}
      <section className="max-w-6xl mx-auto py-16 px-4">
        <h2 className="text-3xl font-bold text-center mb-8">
          Các sản phẩm nổi bật
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {featuredProducts.length > 0 ? (
            featuredProducts.map((p) => (
              <ProductCard
                key={p.id}
                id={p.id}
                name={p.nameProduct}
                price={p.priceProduct}
                image={getImageSrc(p.imageUrl)}
              />
            ))
          ) : (
            <p className="col-span-3 text-center text-gray-500">
              Chưa có sản phẩm nổi bật
            </p>
          )}
        </div>
      </section>
    </div>
  );
}

// Component con hiển thị từng sản phẩm
function ProductCard({ id, name, price, image }) {
  return (
    <div className="border rounded-lg overflow-hidden shadow hover:shadow-lg transition bg-white">
      <img
        src={image}
        alt={name}
        className="w-full h-48 object-cover"
        onError={(e) =>
          (e.target.src = "https://via.placeholder.com/400x300")
        }
        
      />
      <div className="p-4 text-center">
        <h3 className="text-xl font-semibold mb-2">{name}</h3>
        <p className="text-gray-700 mb-3">
          {price ? `${price.toLocaleString()} ₫` : "Chưa có giá"}
        </p>

        <Link
          to={`/product/${id}`}
          className="text-blue-600 hover:underline text-sm"
        >
          Xem chi tiết →
        </Link>
      </div>
    </div>
  );
}
