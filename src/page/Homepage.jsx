import { useState } from "react";
import { useNavigate } from "react-router-dom";
// Import thư viện vẽ biểu đồ
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';
import './Homepage.css'; 

function Home() {
  const navigate = useNavigate();
  const [filter, setFilter] = useState('all');
  const [selectedEmail, setSelectedEmail] = useState(null);

  const mockEmails = [
    { id: 1, sender: "jackpot@lottery.com", subject: "Chúc mừng! Bạn đã trúng thưởng 1 tỷ đồng", label: "spam", reasons: ["trúng thưởng", "1 tỷ đồng"] },
    { id: 2, sender: "giangvien@truong.edu.vn", subject: "Thông báo lịch bảo vệ đồ án An Ninh Mạng", label: "ham", reasons: [] },
    { id: 3, sender: "security@paypal-update.com", subject: "CẢNH BÁO: Tài khoản bị khóa, click ngay để xác minh!", label: "phishing", reasons: ["CẢNH BÁO", "bị khóa", "click ngay", "paypal-update.com"] },
    { id: 4, sender: "nhansu@congty.com", subject: "Thư mời phỏng vấn vị trí Web Developer", label: "ham", reasons: [] },
    { id: 5, sender: "sale@muasam.vn", subject: "Voucher giảm giá 99% dịp cuối năm", label: "spam", reasons: ["Voucher", "giảm giá 99%"] }
  ];

  // Logic tính toán số liệu cho Biểu đồ
  const safeCount = mockEmails.filter(e => e.label === 'ham').length;
  const spamCount = mockEmails.filter(e => e.label === 'spam').length;
  const phishingCount = mockEmails.filter(e => e.label === 'phishing').length;

  const chartData = [
    { name: 'An toàn', value: safeCount, color: '#22c55e' }, // Xanh lá
    { name: 'Spam', value: spamCount, color: '#f59e0b' },    // Vàng cam
    { name: 'Phishing', value: phishingCount, color: '#ef4444' } // Đỏ
  ];

  const getBadgeStyle = (label) => {
    switch(label) {
      case 'phishing': return { className: 'badge-phishing', text: 'Phishing' };
      case 'spam': return { className: 'badge-spam', text: 'Spam' };
      case 'ham': default: return { className: 'badge-safe', text: 'An toàn' };
    }
  };

  const filteredEmails = filter === 'all' 
    ? mockEmails 
    : mockEmails.filter(email => email.label === filter);

  const handleDeleteThreats = () => {
    alert("Đã gửi yêu cầu xuống Backend: Xóa toàn bộ Email Spam và Phishing!");
  };

  return (
    <div className="home-container">
      <div className="results-card">
        <div className="card-header">
          <button className="back-btn" onClick={() => navigate("/")}>
            &larr; Về trang chủ
          </button>
          
          <button className="delete-threats-btn" onClick={handleDeleteThreats}>
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
            Xóa các mối đe dọa
          </button>
        </div>

        <h2>Kết Quả Phân Loại</h2>
        <p className="subtitle">Hệ thống phân tách chi tiết Spam, Phishing và An toàn.</p>

        {/* ================= KHU VỰC BIỂU ĐỒ ================= */}
        <div className="dashboard-summary">
          <div className="chart-box">
            <ResponsiveContainer width="100%" height={180}>
              <PieChart>
                <Pie data={chartData} cx="50%" cy="50%" innerRadius={50} outerRadius={80} paddingAngle={5} dataKey="value">
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="stats-box">
            <div className="stat-item">
              <span className="dot safe-dot"></span>
              <span className="stat-label">An toàn:</span>
              <span className="stat-value">{safeCount}</span>
            </div>
            <div className="stat-item">
              <span className="dot spam-dot"></span>
              <span className="stat-label">Spam:</span>
              <span className="stat-value">{spamCount}</span>
            </div>
            <div className="stat-item">
              <span className="dot phishing-dot"></span>
              <span className="stat-label">Phishing:</span>
              <span className="stat-value">{phishingCount}</span>
            </div>
          </div>
        </div>
        {/* =================================================== */}

        <div className="filter-group">
          <button className={`filter-btn ${filter === 'all' ? 'active' : ''}`} onClick={() => setFilter('all')}>Tất cả</button>
          <button className={`filter-btn ${filter === 'ham' ? 'active' : ''}`} onClick={() => setFilter('ham')}>An toàn</button>
          <button className={`filter-btn ${filter === 'spam' ? 'active' : ''}`} onClick={() => setFilter('spam')}>Spam</button>
          <button className={`filter-btn ${filter === 'phishing' ? 'active' : ''}`} onClick={() => setFilter('phishing')}>Phishing</button>
        </div>

        <ul className="email-list">
          {filteredEmails.length > 0 ? (
            filteredEmails.map((email) => {
              const badge = getBadgeStyle(email.label);
              return (
                <li key={email.id} className="email-item">
                  <div className="email-info">
                    <strong>{email.sender}</strong>
                    <p>{email.subject}</p>
                  </div>
                  
                  <div className="email-actions">
                    <span className={`badge ${badge.className}`}>{badge.text}</span>
                    <button className="detail-btn" onClick={() => setSelectedEmail(email)}>
                      Chi tiết
                    </button>
                  </div>
                </li>
              );
            })
          ) : (
            <li className="no-data">Không có email nào trong mục này.</li>
          )}
        </ul>
      </div>

      {/* CỬA SỔ MODAL */}
      {selectedEmail && (
        <div className="modal-overlay" onClick={() => setSelectedEmail(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Chi tiết phân tích</h3>
              <button className="close-btn" onClick={() => setSelectedEmail(null)}>&times;</button>
            </div>
            <div className="modal-body">
              <p><strong>Người gửi:</strong> {selectedEmail.sender}</p>
              <p><strong>Tiêu đề:</strong> {selectedEmail.subject}</p>
              <div className="ai-analysis">
                <h4>Phân tích từ Machine Learning:</h4>
                {selectedEmail.label === 'ham' ? (
                  <p className="safe-text">Mô hình không phát hiện dấu hiệu bất thường. Đây là thư an toàn.</p>
                ) : (
                  <>
                    <p className="danger-text">Phát hiện cấu trúc câu và từ khóa đáng ngờ!</p>
                    <p>Các từ khóa/Domain bị model Logistic Regression đánh dấu:</p>
                    <div className="keyword-tags">
                      {selectedEmail.reasons.map((word, index) => (
                        <span key={index} className="keyword-tag">{word}</span>
                      ))}
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Home;