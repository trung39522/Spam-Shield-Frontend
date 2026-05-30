import { useState } from "react";
import { useNavigate } from "react-router-dom";
import './Login.css'; 

function Login() {
    const navigate = useNavigate();
    const [isLoading, setIsLoading] = useState(false);

    // Đổi hàm thành async/await để sẵn sàng gọi API Backend thật
    const handleLogin = async (e) => {
        e.preventDefault(); 
        setIsLoading(true); 

        try {
            // =====================================================================
            // [KHU VỰC DÀNH CHO NGƯỜI LÀM BACKEND GHÉP CODE API]
            // =====================================================================
            
            /* CÁCH 1: Nếu Backend xử lý OAuth 2.0 (Google Login) và trả về trang xác thực
               Bỏ comment dòng dưới và thay bằng URL thật:
               window.location.href = "http://localhost:8080/api/auth/google"; 
            */

            /* CÁCH 2: Nếu Backend chỉ cần nhận tín hiệu để tự động quét email local
               Bỏ comment khối code dưới đây và thay URL:
               
               const response = await fetch("http://localhost:8080/api/scan-local-email", {
                   method: "POST",
                   headers: { "Content-Type": "application/json" }
               });
               
               if (response.ok) {
                   setIsLoading(false);
                   navigate("/home"); // Nếu Backend báo OK thì mới chuyển sang trang Kết quả
                   return;
               } else {
                   alert("Lỗi: Không thể kết nối với Backend!");
                   setIsLoading(false);
                   return;
               }
            */
            // =====================================================================

            // Đoạn này dùng tạm để bạn (Frontend) test giao diện khi chưa ghép API
            // Khi nào ghép Backend vào thì XÓA đoạn setTimeout này đi nhé!
            setTimeout(() => {
                setIsLoading(false); 
                navigate("/home");   
            }, 2000);

        } catch (error) {
            console.error("Lỗi mất kết nối máy chủ:", error);
            setIsLoading(false);
        }
    };

    return (
        <div className="container">
            <div className="login-card">
                
                <img src="/logohaui.png" alt="Logo HaUI" className="haui-logo" />
                
                <h2>Spam Shield</h2>
                <p className="subtitle">Hệ thống phân loại Email an toàn</p>

                <div className="project-info">
                    <span className="class-code">Mã lớp: 20252IT6070004</span>
                    <span className="group-name">NHÓM 9</span>
                </div>

                <form id="spamForm" onSubmit={handleLogin}>
                    <button type="submit" className="sso-btn" disabled={isLoading}>
                        {isLoading ? (
                            "Đang kết nối tài khoản..."
                        ) : (
                            <>
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 48 48">
                                    <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/>
                                    <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/>
                                    <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/>
                                    <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/>
                                </svg>
                                Tiếp tục với Google
                            </>
                        )}
                    </button>
                </form>
            </div>
            <div className="login-footer">
                <p>Học phần: An Ninh Mạng • Đại học Công nghiệp Hà Nội</p>
            </div>
        </div>
    );
}

export default Login;