'use client';

import { Link } from 'react-router-dom'
import { useState } from 'react';
import { ShoppingCart, Trash2, Minus, Plus, ArrowRight, Loader2 } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { buildVNPayUrl } from "../../utils/vnpay";

// Cấu hình VNPay
const VNPAY_URL = "https://sandbox.vnpayment.vn/paymentv2/vpcpay.html";
const VNP_TMNCODE = "2K85OUA7";
const VNP_SECRET = "M6FTLTSIH5L5P83RLRZGFVXDDSNZDEQ2";

export default function CartPage() {
    const { cart, removeFromCart, updateQuantity, cartTotal = 0, clearCart } = useCart();
    const [processing, setProcessing] = useState(false);

    const totalItems = cart ? cart.reduce((total, item) => total + (item.qty || 0), 0) : 0;

    // ✅ Bê nguyên hàm lấy ảnh từ ProductList sang đây để đảm bảo hiện ảnh 100%
    const getImageSrc = (url) => {
        if (!url) return "/images/placeholder.png"; 
        if (url.startsWith("http")) return url;      
        return `http://localhost:8080${url}`;        
    };

    const getPrice = (item) => {
        if (item.pricesale && item.pricesale > 0) return item.pricesale;
        return item.price || 0;
    };

    const handlePayment = () => {
        if (!cart || cart.length === 0) {
            alert("Giỏ hàng trống!");
            return;
        }
        try {
            setProcessing(true);
            const orderId = "ORDER_" + new Date().getTime(); 
            const paymentUrl = buildVNPayUrl({
                vnpUrl: VNPAY_URL,
                tmnCode: VNP_TMNCODE,
                secret: VNP_SECRET,
                amount: cartTotal,
                orderInfo: `Thanh toan don hang ${orderId}`,
                returnUrl: window.location.origin + "/payment-return",
                txnRef: orderId
            });
            window.location.href = paymentUrl;
        } catch (error) {
            alert("Có lỗi xảy ra khi tạo thanh toán.");
            setProcessing(false);
        }
    };

    return (
        <div className="max-w-6xl mx-auto px-4 py-10 min-h-[60vh]">
            <h1 className="text-3xl font-extrabold mb-8 flex items-center gap-3 border-b pb-4">
                <ShoppingCart className="text-indigo-600 w-10 h-10" /> 
                Giỏ hàng của bạn 
                {totalItems > 0 && <span className="text-xl text-gray-400 font-normal">({totalItems} sản phẩm)</span>}
            </h1>

            {cart.length === 0 ? (
                <div className="text-center p-12 bg-white rounded-2xl border shadow-sm">
                    <h2 className="text-2xl font-bold mb-4">Giỏ hàng đang trống</h2>
                    <Link to="/product" className="bg-indigo-600 text-white px-8 py-3 rounded-full inline-flex items-center gap-2 hover:bg-indigo-700 transition">
                        Tiếp tục mua sắm <ArrowRight size={18}/>
                    </Link>
                </div>
            ) : (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-2 space-y-4">
                        <div className="bg-white rounded-xl border shadow-sm divide-y overflow-hidden">
                            {cart.map((item) => (
                                <div key={item.id} className="p-6 flex flex-col sm:flex-row gap-4 items-center group hover:bg-gray-50 transition">
                                    {/* ✅ SỬA TẠI ĐÂY: Dùng getImageSrc với biến item.thumbnail (imageUrl từ ProductList) */}
                                    <div className="w-24 h-24 flex-shrink-0 bg-white border rounded-lg overflow-hidden">
                                        <img 
                                            src={getImageSrc(item.thumbnail)} 
                                            className="w-full h-full object-cover" 
                                            alt={item.name} 
                                            onError={(e) => { e.target.src = "https://placehold.co/100x100?text=No+Image"; }}
                                        />
                                    </div>

                                    <div className="flex-1 text-center sm:text-left">
                                        <h3 className="font-bold text-lg text-gray-800 line-clamp-1">{item.name}</h3>
                                        <div className="mt-1">
                                            <span className="text-indigo-600 font-bold text-lg">{getPrice(item).toLocaleString()}₫</span>
                                            {item.pricesale > 0 && (
                                                <span className="ml-2 text-sm text-gray-400 line-through">{(item.price || 0).toLocaleString()}₫</span>
                                            )}
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-3 bg-gray-100 rounded-lg p-1">
                                        <button onClick={() => updateQuantity(item.id, item.qty - 1)} className="p-2 hover:bg-white rounded shadow-sm transition"><Minus size={14}/></button>
                                        <span className="w-8 text-center font-bold text-gray-700">{item.qty}</span>
                                        <button onClick={() => updateQuantity(item.id, item.qty + 1)} className="p-2 hover:bg-white rounded shadow-sm transition"><Plus size={14}/></button>
                                    </div>

                                    <button 
                                        onClick={() => removeFromCart(item.id)} 
                                        className="text-gray-400 hover:text-red-500 p-2 transition"
                                        title="Xóa sản phẩm"
                                    >
                                        <Trash2 size={22}/>
                                    </button>
                                </div>
                            ))}
                        </div>
                        <div className="flex justify-between items-center">
                            <Link to="/product" className="text-indigo-600 font-medium hover:underline">← Tiếp tục mua sắm</Link>
                            <button onClick={clearCart} className="text-red-500 text-sm hover:underline font-medium">Xóa toàn bộ giỏ hàng</button>
                        </div>
                    </div>

                    <div className="lg:col-span-1">
                        <div className="bg-white p-6 rounded-2xl shadow-lg border border-indigo-50 sticky top-24">
                            <h3 className="text-xl font-bold mb-6 pb-4 border-b">Tóm tắt đơn hàng</h3>
                            <div className="space-y-3 mb-6">
                                <div className="flex justify-between text-gray-600">
                                    <span>Tạm tính:</span>
                                    <span>{cartTotal.toLocaleString()}₫</span>
                                </div>
                                <div className="flex justify-between text-gray-600">
                                    <span>Giao hàng:</span>
                                    <span className="text-green-600 font-medium">Miễn phí</span>
                                </div>
                            </div>
                            <div className="flex justify-between text-xl font-bold border-t pt-4 mb-8">
                                <span>Tổng cộng:</span>
                                <span className="text-indigo-600">{cartTotal.toLocaleString()}₫</span>
                            </div>
                            <button 
                                onClick={handlePayment} 
                                disabled={processing} 
                                className="w-full bg-indigo-600 text-white py-4 rounded-xl font-bold text-lg shadow-lg hover:bg-indigo-700 active:scale-95 transition disabled:opacity-50 flex justify-center items-center gap-2"
                            >
                                {processing ? (
                                    <><Loader2 className="animate-spin"/> Đang xử lý...</>
                                ) : (
                                    'THANH TOÁN VNPAY'
                                )}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}