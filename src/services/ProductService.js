const API_BASE_URL = "http://localhost:8080/api"; // Thay đổi port nếu bạn chạy port khác

const ProductService = {
    // Lấy link ảnh từ backend (khớp với cấu trúc /static/images của bạn)
    getImageUrl: (imageName) => {
        if (!imageName) return "https://placehold.co/400x400?text=No+Image";
        // Giả sử bạn có một route ở backend để phục vụ ảnh static
        return `${API_BASE_URL}/products/images/${imageName}`;
    },

    // Lấy danh sách sản phẩm
    getAllProducts: async () => {
        const response = await fetch(`${API_BASE_URL}/products`);
        return await response.json();
    },

    // Lấy chi tiết sản phẩm theo ID
    getProductById: async (id) => {
        const response = await fetch(`${API_BASE_URL}/products/${id}`);
        return await response.json();
    }
};

export default ProductService;