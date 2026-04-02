import React, { useState } from "react";
import api from "../../api/api";
import { useNavigate, Link } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      // Gọi đúng API backend có thật
      const res = await api.post("/auth/login", {
        email,
        password,
      });

      console.log("Login response:", res.data);

      // Lưu token và user
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data));
      localStorage.setItem("role", res.data.role); // "ROLE_ADMIN" hoặc "ROLE_USER"

      // Điều hướng theo role
      if (res.data.role === "ROLE_ADMIN") navigate("/admin");
      else navigate("/");
    } catch (err) {
      console.error("Login failed:", err.response?.data || err);
      setError(err.response?.data?.message || "Đăng nhập thất bại, vui lòng kiểm tra lại!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 px-4">
      <div className="max-w-5xl w-full flex flex-col lg:flex-row items-center gap-10">
        {/* Bên trái: giới thiệu / banner */}
        <div className="text-white flex-1">
          <div className="inline-flex items-center px-3 py-1 rounded-full bg-slate-800/70 text-xs mb-4 border border-slate-700">
            <span className="w-2 h-2 rounded-full bg-emerald-400 mr-2" />
            Đăng nhập để tiếp tục mua sắm
          </div>
          <h1 className="text-3xl lg:text-4xl font-bold mb-4">
            Chào mừng bạn quay lại 👋
          </h1>
          <p className="text-sm lg:text-base text-slate-300 mb-6">
            Quản lý đơn hàng, theo dõi lịch sử mua sắm và thanh toán an toàn với
            VNPay chỉ trong vài bước đơn giản.
          </p>

          <ul className="space-y-2 text-sm text-slate-300">
            <li>• Thanh toán nhanh chóng và bảo mật</li>
            <li>• Lưu trữ thông tin đơn hàng & giỏ hàng</li>
            <li>• Ưu đãi dành riêng cho thành viên đăng nhập</li>
          </ul>
        </div>

        {/* Bên phải: form đăng nhập */}
        <div className="flex-1 max-w-md w-full">
          <div className="bg-white/95 backdrop-blur shadow-2xl rounded-3xl p-8">
            <h2 className="text-2xl font-semibold text-slate-900 mb-1">
              Đăng nhập
            </h2>
            <p className="text-xs text-slate-500 mb-5">
              Nhập email và mật khẩu để tiếp tục.
            </p>

            {error && (
              <div className="mb-4 rounded-2xl bg-rose-50 border border-rose-200 px-4 py-3 text-xs text-rose-600 flex items-start gap-2">
                <span className="mt-0.5">⚠️</span>
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">
                  Email
                </label>
                <input
                  type="email"
                  placeholder="vd: user@gmail.com"
                  className="w-full border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 rounded-xl px-3 py-2.5 text-sm outline-none transition"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  autoComplete="email"
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="block text-xs font-medium text-slate-600">
                    Mật khẩu
                  </label>
                  {/* Có thể thêm "Quên mật khẩu?" sau nếu muốn */}
                </div>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="Nhập mật khẩu của bạn"
                    className="w-full border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 rounded-xl px-3 py-2.5 text-sm outline-none transition pr-10"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    autoComplete="current-password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    className="absolute inset-y-0 right-0 px-3 flex items-center text-slate-400 hover:text-slate-600 text-xs"
                  >
                    {showPassword ? "Ẩn" : "Hiện"}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className={`w-full mt-2 flex items-center justify-center rounded-xl py-2.5 text-sm font-semibold text-white transition ${
                  loading
                    ? "bg-blue-400 cursor-not-allowed"
                    : "bg-blue-600 hover:bg-blue-700"
                }`}
              >
                {loading ? (
                  <>
                    <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                    Đang đăng nhập...
                  </>
                ) : (
                  "Đăng nhập"
                )}
              </button>
            </form>

            <p className="mt-5 text-xs text-slate-500 text-center">
              Chưa có tài khoản?{" "}
              <Link
                to="/register"
                className="text-blue-600 hover:text-blue-700 font-semibold"
              >
                Đăng ký ngay
              </Link>
            </p>
          </div>

          <p className="mt-4 text-[11px] text-center text-slate-400">
            Bằng việc đăng nhập, bạn đồng ý với{" "}
            <span className="underline">Điều khoản sử dụng</span> và{" "}
            <span className="underline">Chính sách bảo mật</span> của chúng tôi.
          </p>
        </div>
      </div>
    </div>
  );
}
