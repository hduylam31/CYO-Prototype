# 🚀 MKT AI Platform — Demo Prototype

**Marketing Intelligence Platform** — Web prototype front-end only (no backend) để team Marketing trải nghiệm 4 workflow AI-powered theo sơ đồ tham chiếu.

---

## 🎯 Mục tiêu

Demo nội bộ cho team MKT trải nghiệm 4 workflow AI:
- **UC5** — Insight Discovery (Chat hỏi AI để khám phá dữ liệu KH)
- **UC2** — Segment Builder (Tạo nhóm KH từ mô tả tiếng Việt)
- **UC7** — Content Recommender (AI sinh nội dung campaign)
- **UC8** — Approval Workflow (Duyệt campaign trước khi gửi)

---

## ✅ Tính năng đã hoàn thiện

### UC5 — Insight Discovery
- [x] Chat interface tiếng Việt với AI
- [x] 6 câu hỏi mẫu có thể click để điền vào
- [x] Animation workflow steps (MKT User → CYO MCP → DataAnalyst → InsightGen → QualifyCheck → Kết quả)
- [x] AI response có bảng dữ liệu + highlight insight + gợi ý tiếp theo
- [x] 6 bộ response mẫu: win-back, top KH, cohort, cross-sell, channel trend, churn rate

### UC2 — Segment Builder
- [x] Nhập mô tả segment bằng tiếng Việt
- [x] 5 segment mẫu có thể click nhanh
- [x] Auto-generate Filter Logic + Elasticsearch JSON query
- [x] Preview segment: count KH, % tổng DB, AOV, ngày chưa mua TB
- [x] Bảng preview 8 KH mẫu với RFM score
- [x] Cảnh báo khi segment count < 500 + nút nới rộng điều kiện
- [x] Nút Xác nhận Segment → mở Export panel
- [x] Export 4 kênh: Zalo OA, SMS, Facebook Ads, Excel
- [x] Nút "Gửi sang UC7" để chuyển segment sang Content Recommender

### UC7 — Content Recommender
- [x] Nhận segment từ UC2 tự động
- [x] Chọn kênh: ZNS Zalo, SMS, Email, Push Notification
- [x] Chọn mục tiêu: Win-back, Upsell, Birthday, Flash Sale, Loyalty
- [x] Chọn số biến thể: 1/2/3 bản
- [x] ContentGen Agent tạo draft với Brand Voice YODY
- [x] Nội dung có thể chỉnh sửa trực tiếp
- [x] Nút "Tạo lại" từng biến thể
- [x] Chỉ số: độ phù hợp %, số ký tự, Brand Voice check
- [x] Nút "Gửi sang UC8" → auto-chuyển sang Approval tab

### UC8 — Approval Workflow
- [x] Danh sách campaign theo 4 trạng thái: Chờ duyệt / Đã duyệt / Từ chối / Đã gửi
- [x] 8 campaign mẫu có sẵn
- [x] Thông báo đã gửi: Zalo + Slack + Email
- [x] Panel chi tiết: Segment, kênh, nội dung, người tạo, ngân sách
- [x] Nút Duyệt → tự động gửi campaign sau 2 giây (mock)
- [x] Nút Từ chối với ghi chú
- [x] Kết quả gửi: Open rate, CTR, Conversion (mock)
- [x] Nút tạo campaign mẫu demo
- [x] Counter badge cập nhật realtime

### UX/General
- [x] Sidebar navigation với status dot animation
- [x] Loading overlay với step-by-step animation
- [x] Toast notifications (success/error/info/warning)
- [x] Workflow step strip animation (processing → done)
- [x] Responsive design (mobile-friendly)
- [x] Toàn bộ tiếng Việt, không cần backend

---

## 📁 Cấu trúc file

```
index.html          — Trang chính, toàn bộ 4 workflow
css/
  style.css          — Toàn bộ CSS, responsive, animations
js/
  data.js            — Dữ liệu mẫu cho UC5/UC2/UC7/UC8
  app.js             — Logic tương tác, state management
```

---

## 🗂️ Dữ liệu mẫu

| Module | Loại dữ liệu | Số lượng mẫu |
|--------|-------------|-------------|
| UC5 | Response mẫu cho 6 loại câu hỏi | 6 bộ response + bảng dữ liệu |
| UC2 | Segment preset | 5 segments + 8 rows KH mỗi segment |
| UC7 | Content templates | 5 goals × 4 channels × 2 variants = 40 bản |
| UC8 | Campaign mẫu | 8 campaigns (3 pending, 2 approved, 1 rejected, 2 sent) |

---

## 🔗 Đường dẫn & tham số

| URL | Mô tả |
|-----|-------|
| `index.html` | Trang chính — UC5 mở mặc định |
| `index.html#uc5` | Insight Discovery |
| `index.html#uc2` | Segment Builder |
| `index.html#uc7` | Content Recommender |
| `index.html#uc8` | Approval Workflow |

---

## 🔮 Recommended Next Steps

1. **Kết nối real Elasticsearch API** — thay mock responses bằng real queries
2. **Tích hợp Auth** — login theo role MKT Executor / MKT Lead
3. **Thêm Charts** — biểu đồ Cohort, RFM matrix, Channel attribution
4. **Push notifications thực** — Webhook Zalo/Slack/Email khi submit duyệt
5. **Export thực** — Generate Excel/CSV download từ segment data
6. **A/B Test tracking** — Track CTR/conversion của content variants
7. **Campaign history** — Lưu lịch sử và analytics campaign đã gửi
8. **Mobile app** — Progressive Web App (PWA) cho MKT Lead duyệt trên điện thoại

---

## 🛠️ Tech Stack

- **HTML5** — Semantic markup
- **CSS3** — Custom properties, Grid, Flexbox, Animations
- **Vanilla JavaScript** — ES6+, no framework
- **Font Awesome 6** — Icons (CDN)
- **Google Fonts (Inter)** — Typography
- **No backend** — 100% client-side demo

---

*Prototype tạo cho YODY MKT Team — Internal Demo Only*
