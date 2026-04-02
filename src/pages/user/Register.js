import React, { useState } from "react";
import api from "../../api/api";
import { useNavigate, Link } from "react-router-dom";

export default function Register() {
  const [email, setEmail] = useState("");
  const [name, setName] = useState(""); // tên hiển thị / username
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    if (!email || !name || !password || !confirm) {
      setError("Vui lòng nhập đầy đủ thông tin.");
      return;
    }

    if (password !== confirm) {
      setError("Mật khẩu xác nhận không khớp.");
      return;
    }

    try {
      setLoading(true);

      await api.post("/users/register", {
        email,
        username: name, // tên hiển thị
        password,
        role: "ROLE_USER",
      });

      setSuccess("🎉 Đăng ký thành công! Đang chuyển hướng tới trang đăng nhập...");
      setEmail("");
      setName("");
      setPassword("");
      setConfirm("");

      setTimeout(() => navigate("/login"), 1500);
    } catch (err) {
      console.error("Register error:", err.response?.data || err);
      setError(err.response?.data?.message || "Đăng ký thất bại, vui lòng thử lại!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 px-4">
      <div className="max-w-5xl w-full flex flex-col lg:flex-row items-center gap-10">
        {/* Bên trái: giới thiệu */}
        <div className="text-white flex-1">
          <div className="inline-flex items-center px-3 py-1 rounded-full bg-slate-800/70 text-xs mb-4 border border-slate-700">
            <span className="w-2 h-2 rounded-full bg-emerald-400 mr-2" />
            Tạo tài khoản mới trong vài giây
          </div>
          <h1 className="text-3xl lg:text-4xl font-bold mb-4">
            Bắt đầu hành trình mua sắm của bạn 🛒
          </h1>
          <p className="text-sm lg:text-base text-slate-300 mb-6">
            Đăng ký tài khoản để lưu giỏ hàng, theo dõi đơn hàng và thanh toán
            nhanh với VNPay.
          </p>

          <ul className="space-y-2 text-sm text-slate-300">
            <li>• Lưu thông tin và lịch sử mua sắm</li>
            <li>• Nhận các ưu đãi dành cho thành viên</li>
            <li>• Trải nghiệm thanh toán an toàn, tiện lợi</li>
          </ul>
        </div>

        {/* Bên phải: form đăng ký */}
        <div className="flex-1 max-w-md w-full">
          <div className="bg-white/95 backdrop-blur shadow-2xl rounded-3xl p-8">
            <h2 className="text-2xl font-semibold text-slate-900 mb-1">
              Đăng ký tài khoản
            </h2>
            <p className="text-xs text-slate-500 mb-5">
              Điền thông tin bên dưới để tạo tài khoản mới.
            </p>

            {error && (
              <div className="mb-4 rounded-2xl bg-rose-50 border border-rose-200 px-4 py-3 text-xs text-rose-600 flex items-start gap-2">
                <span className="mt-0.5">⚠️</span>
                <span>{error}</span>
              </div>
            )}

            {success && (
              <div className="mb-4 rounded-2xl bg-emerald-50 border border-emerald-200 px-4 py-3 text-xs text-emerald-700 flex items-start gap-2">
                <span className="mt-0.5">✅</span>
                <span>{success}</span>
              </div>
            )}

            <form onSubmit={handleRegister} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">
                  Tên hiển thị
                </label>
                <input
                  type="text"
                  placeholder="VD: Nguyễn Văn A"
                  className="w-full border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 rounded-xl px-3 py-2.5 text-sm outline-none transition"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">
                  Email đăng nhập
                </label>
                <input
                  type="email"
                  placeholder="VD: user@gmail.com"
                  className="w-full border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 rounded-xl px-3 py-2.5 text-sm outline-none transition"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  autoComplete="email"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-600 mb-1">
                    Mật khẩu
                  </label>
                  <input
                    type="password"
                    placeholder="Tối thiểu 6 ký tự"
                    className="w-full border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 rounded-xl px-3 py-2.5 text-sm outline-none transition"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    autoComplete="new-password"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-600 mb-1">
                    Nhập lại mật khẩu
                  </label>
                  <input
                    type="password"
                    placeholder="Nhập lại mật khẩu"
                    className="w-full border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 rounded-xl px-3 py-2.5 text-sm outline-none transition"
                    value={confirm}
                    onChange={(e) => setConfirm(e.target.value)}
                    required
                  />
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
                    Đang tạo tài khoản...
                  </>
                ) : (
                  "Đăng ký"
                )}
              </button>
            </form>

            <p className="mt-5 text-xs text-slate-500 text-center">
              Đã có tài khoản?{" "}
              <Link
                to="/login"
                className="text-blue-600 hover:text-blue-700 font-semibold"
              >
                Đăng nhập ngay
              </Link>
            </p>
          </div>

          <p className="mt-4 text-[11px] text-center text-slate-400">
            Khi đăng ký, bạn đồng ý với{" "}
            <span className="underline">Điều khoản sử dụng</span> và{" "}
            <span className="underline">Chính sách bảo mật</span> của chúng tôi.
          </p>
        </div>
      </div>
    </div>
  );
}
