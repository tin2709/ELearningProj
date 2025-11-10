// Path: frontend/src/api/axiosInstance.ts
import axios from 'axios';

// Tạo một instance của Axios với cấu hình mặc định.
const axiosInstance = axios.create({
  // baseURL: URL cơ sở của Backend API C#.
  // Sử dụng biến môi trường NEXT_PUBLIC_API_BASE_URL để linh hoạt cấu hình.
  // Trong môi trường development, nó sẽ là 'http://localhost:5089/api' (ví dụ).
  baseURL: process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:5089/api', 
  
  // Header Content-Type mặc định cho tất cả các request là application/json.
  headers: {
    'Content-Type': 'application/json',
  },
  // Bạn có thể thêm các cấu hình khác ở đây, ví dụ: timeout, credentials, v.v.
  // timeout: 5000, // Hết thời gian sau 5 giây
  // withCredentials: true, // Gửi cookies nếu có (quan trọng cho xác thực dựa trên session/cookie)
});

export default axiosInstance;