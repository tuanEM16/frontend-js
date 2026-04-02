import React, { useEffect, useState } from "react";
import axios from "axios";

function TestHateoas() {
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setError(null);

        const response = await axios.get("http://localhost:8080/api/products/1:1");
        setData(response.data);
      } catch (err) {
        console.error("Lỗi khi gọi API:", err);

        if (err.response) {
          // Lấy JSON lỗi từ backend
          const errorData = err.response.data;
          setError(
            `⛔ ${errorData.error} (${errorData.status})\n${errorData.message}\n${errorData.path}`
          );
        } else {
          setError("❌ Không thể kết nối tới server.");
        }
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading)
    return (
      <div className="text-center mt-10 text-gray-500">Đang tải dữ liệu...</div>
    );

  if (error)
    return (
      <div className="text-center mt-10 text-red-500 font-semibold whitespace-pre-line">
        {error}
      </div>
    );

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">Kết quả:</h2>
      <pre>{JSON.stringify(data, null, 2)}</pre>
    </div>
  );
}

export default TestHateoas;
