import { BrowserRouter, Routes, Route } from "react-router-dom";

// Import 2 giao diện mình vừa tạo từ trong thư mục page
import Login from "./page/Login";
import Home from "./page/Homepage"; // Lưu ý: Tên file của bạn phải đúng là Homepage.jsx

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Đường dẫn mặc định "/" sẽ mở trang Đăng nhập */}
        <Route path="/" element={<Login />} />
        
        {/* Đường dẫn "/home" sẽ mở trang Kết quả phân loại */}
        <Route path="/home" element={<Home />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;