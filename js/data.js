/* ═══════════════════════════════════════
   MKT AI Platform — Sample Data (Mock)
   Dữ liệu mẫu cho team MKT demo
═══════════════════════════════════════ */

// ── UC5: Insight Discovery — Câu hỏi & Response mẫu ──────────────────────────

const UC5_RESPONSES = {

  "winback_60": {
    question_keywords: ["60 ngày", "chưa mua lại", "win-back"],
    steps: ["Phân tích ngôn ngữ truy vấn...", "Tìm kiếm trên Elasticsearch (6M records)...", "Phân tích RFM Score...", "Validate số liệu (QualifyCheck)..."],
    response_text: `Tôi đã phân tích dữ liệu khách hàng và tìm thấy kết quả sau:`,
    table: {
      title: "📋 Khách hàng chưa mua lại ≥ 60 ngày (Top 10)",
      headers: ["Customer ID", "Tên", "Khu vực", "Ngày mua cuối", "Tổng chi tiêu", "RFM"],
      rows: [
        ["KH-004821", "Nguyễn Văn Minh", "Hà Nội", "15/11/2024", "4.250.000đ", "HIGH"],
        ["KH-012309", "Trần Thị Hoa", "TP.HCM", "10/11/2024", "3.120.000đ", "HIGH"],
        ["KH-087432", "Lê Minh Tuấn", "Đà Nẵng", "08/11/2024", "2.890.000đ", "MID"],
        ["KH-023187", "Phạm Thu Hương", "Hà Nội", "05/11/2024", "5.670.000đ", "HIGH"],
        ["KH-056721", "Nguyễn Thị Lan", "Cần Thơ", "01/11/2024", "1.980.000đ", "MID"],
        ["KH-098123", "Vũ Đức Thành", "Hải Phòng", "28/10/2024", "3.450.000đ", "MID"],
        ["KH-034567", "Hoàng Thị Nga", "TP.HCM", "25/10/2024", "6.230.000đ", "HIGH"],
        ["KH-071298", "Đinh Văn Hùng", "Hà Nội", "20/10/2024", "2.100.000đ", "LOW"],
        ["KH-045612", "Bùi Thị Mai", "Huế", "18/10/2024", "4.780.000đ", "HIGH"],
        ["KH-089341", "Đỗ Minh Khoa", "TP.HCM", "15/10/2024", "1.560.000đ", "LOW"]
      ]
    },
    highlight: "⚡ Tổng <strong>18.432 khách hàng</strong> chưa mua từ ≥60 ngày. Nhóm HIGH RFM (6.218 KH) có tiềm năng win-back cao nhất, AOV trung bình 3.8M đ.",
    suggestions: ["Tạo segment win-back 60 ngày →", "Xem phân tích Cohort →", "So sánh với tháng trước →"]
  },

  "top20_q4": {
    question_keywords: ["top 20", "giá trị", "Q4", "cao nhất"],
    steps: ["Parse query 'Top 20 KH Q4'...", "Aggregate pipeline trên 6M records...", "Sắp xếp theo total_revenue DESC...", "Validate & format kết quả..."],
    response_text: `Đây là Top 20 khách hàng có giá trị đơn hàng cao nhất trong Q4/2024:`,
    table: {
      title: "🏆 Top 20 KH — Tổng doanh thu Q4/2024",
      headers: ["Hạng", "Customer ID", "Khu vực", "Tổng Q4", "Số đơn", "Tier"],
      rows: [
        ["#1", "KH-001234", "TP.HCM", "42.500.000đ", "18 đơn", "PLATINUM"],
        ["#2", "KH-005678", "Hà Nội", "38.200.000đ", "15 đơn", "PLATINUM"],
        ["#3", "KH-009012", "TP.HCM", "31.750.000đ", "12 đơn", "GOLD"],
        ["#4", "KH-003456", "Hà Nội", "28.900.000đ", "11 đơn", "GOLD"],
        ["#5", "KH-007890", "Đà Nẵng", "25.600.000đ", "10 đơn", "GOLD"],
        ["#6", "KH-011234", "TP.HCM", "22.300.000đ", "9 đơn", "GOLD"],
        ["#7", "KH-002345", "Hà Nội", "19.800.000đ", "8 đơn", "SILVER"],
        ["#8", "KH-006789", "Cần Thơ", "18.450.000đ", "8 đơn", "SILVER"],
        ["#9", "KH-010123", "TP.HCM", "17.200.000đ", "7 đơn", "SILVER"],
        ["#10", "KH-004567", "Hà Nội", "15.900.000đ", "7 đơn", "SILVER"]
      ]
    },
    highlight: "💰 Top 10 KH đóng góp <strong>260.6 triệu đồng</strong> trong Q4 — chiếm 8.3% tổng doanh thu. Cần chương trình Loyalty/VIP riêng cho nhóm này.",
    suggestions: ["Tạo segment VIP Q4 →", "Gợi ý nội dung tri ân →", "Xem xu hướng mua sắm →"]
  },

  "cohort_retention": {
    question_keywords: ["cohort", "retention", "tháng 10"],
    steps: ["Truy vấn Cohort tháng 10/2024...", "Tính retention rate theo tuần...", "So sánh với Cohort tháng 9...", "Phân tích nguyên nhân drop-off..."],
    response_text: `Phân tích Cohort Retention cho KH mới tháng 10/2024:`,
    table: {
      title: "📊 Cohort Retention — KH Mới Tháng 10/2024",
      headers: ["Cohort", "Kích cỡ", "Tuần 1", "Tuần 2", "Tuần 4", "Tuần 8", "Tuần 12"],
      rows: [
        ["Oct 2024", "12.450", "100%", "68%", "45%", "28%", "19%"],
        ["Sep 2024", "11.230", "100%", "65%", "42%", "25%", "17%"],
        ["Aug 2024", "10.890", "100%", "61%", "39%", "22%", "15%"],
        ["Jul 2024", "13.120", "100%", "70%", "48%", "31%", "22%"],
        ["Jun 2024", "9.870",  "100%", "59%", "36%", "20%", "13%"]
      ]
    },
    highlight: "📈 Cohort tháng 10 có retention <strong>tốt hơn 3–5%</strong> so với tháng 9 và 8. Tuần 2→4 là giai đoạn drop-off lớn nhất — đây là cơ hội tốt để gửi campaign nhắc mua lại.",
    suggestions: ["Tạo campaign tuần 2 cho KH mới →", "So sánh kênh acquisition →", "Xem nguyên nhân churn →"]
  },

  "polo_jacket": {
    question_keywords: ["polo", "áo khoác", "chưa thử"],
    steps: ["Tìm KH mua polo trong 180 ngày...", "Lọc KH chưa mua áo khoác...", "Cross-sell scoring...", "Validate kết quả..."],
    response_text: `Tìm thấy khách hàng có tiềm năng cross-sell cao (Polo → Áo khoác):`,
    table: {
      title: "🔄 Cross-sell Opportunity: Polo → Áo khoác",
      headers: ["Customer ID", "Lần mua Polo gần nhất", "Số lần mua Polo", "AOV", "Xác suất mua AK"],
      rows: [
        ["KH-034821", "12/01/2025", "4 lần", "2.890.000đ", "87%"],
        ["KH-056432", "08/01/2025", "3 lần", "3.120.000đ", "82%"],
        ["KH-078921", "05/01/2025", "5 lần", "4.230.000đ", "91%"],
        ["KH-012387", "02/01/2025", "2 lần", "1.980.000đ", "74%"],
        ["KH-091234", "29/12/2024", "3 lần", "2.650.000đ", "79%"],
        ["KH-045678", "26/12/2024", "6 lần", "5.100.000đ", "93%"],
        ["KH-023456", "22/12/2024", "2 lần", "2.100.000đ", "71%"],
        ["KH-067891", "18/12/2024", "4 lần", "3.450.000đ", "85%"]
      ]
    },
    highlight: "🎯 Có <strong>9.234 KH</strong> mua polo nhưng chưa mua áo khoác. Score trung bình 78% — rất phù hợp để campaign cross-sell mùa lạnh.",
    suggestions: ["Tạo segment cross-sell →", "Gợi ý nội dung áo khoác →", "Lên campaign ngay →"]
  },

  "zalo_sms_trend": {
    question_keywords: ["zalo", "sms", "kênh", "xu hướng", "3 tháng"],
    steps: ["Query attribution data 90 ngày...", "Phân tích conversion rate theo kênh...", "So sánh Zalo vs SMS...", "Tính ROI từng kênh..."],
    response_text: `Phân tích xu hướng doanh thu theo kênh Zalo vs SMS (3 tháng gần nhất):`,
    table: {
      title: "📱 Zalo vs SMS — Revenue Attribution (Oct–Dec 2024)",
      headers: ["Tháng", "Zalo Rev", "SMS Rev", "Zalo CTR", "SMS CTR", "Zalo ROI", "SMS ROI"],
      rows: [
        ["Tháng 10", "1.23 tỷ", "890 triệu", "8.4%", "4.2%", "12.3x", "8.7x"],
        ["Tháng 11", "1.56 tỷ", "920 triệu", "9.1%", "4.5%", "14.1x", "9.2x"],
        ["Tháng 12", "2.12 tỷ", "1.04 tỷ",  "11.2%", "4.8%", "18.6x", "10.1x"]
      ]
    },
    highlight: "🚀 Zalo liên tục tăng trưởng — tháng 12 đạt <strong>2.12 tỷ đồng (+36% vs tháng 10)</strong> với ROI 18.6x. Đề xuất tăng ngân sách Zalo ZNS 30% trong Q1/2025.",
    suggestions: ["Tạo campaign Zalo →", "Phân tích chi tiết ZNS →", "So sánh Email vs Push →"]
  },

  "churn_rate": {
    question_keywords: ["churn", "KH mới", "90 ngày"],
    steps: ["Cohort analysis 90 ngày đầu...", "Tính churn rate by channel...", "Benchmark với Q3...", "Validate & insight..."],
    response_text: `Phân tích tỷ lệ churn của khách hàng mới trong 90 ngày đầu:`,
    table: {
      title: "📉 Churn Rate KH Mới — 90 Ngày Đầu",
      headers: ["Kênh Acquisition", "KH Mới", "Giữ chân 30n", "Giữ chân 60n", "Giữ chân 90n", "Churn 90n"],
      rows: [
        ["Zalo ZNS",     "8.450",  "74%", "52%", "38%", "62%"],
        ["Facebook Ads", "12.230", "61%", "41%", "27%", "73%"],
        ["SMS Campaign", "5.120",  "69%", "47%", "33%", "67%"],
        ["Email",        "3.890",  "78%", "58%", "44%", "56%"],
        ["Organic",      "7.340",  "82%", "64%", "51%", "49%"]
      ]
    },
    highlight: "⚠️ Kênh Facebook Ads có churn cao nhất: <strong>73% trong 90 ngày</strong>. KH Organic có retention tốt nhất (51% sau 90 ngày) — nên tập trung onboarding sequence cho KH từ paid channels.",
    suggestions: ["Tạo onboarding sequence →", "Phân tích lý do churn →", "Tối ưu kênh FB Ads →"]
  },

  "default": {
    steps: ["Phân tích câu hỏi...", "Truy vấn dữ liệu...", "Tổng hợp kết quả...", "Kiểm tra độ chính xác..."],
    response_text: `Đây là kết quả phân tích dựa trên yêu cầu của bạn:`,
    table: {
      title: "📊 Kết quả phân tích tổng hợp",
      headers: ["Chỉ số", "Giá trị", "So tháng trước", "Đánh giá"],
      rows: [
        ["Tổng KH hoạt động", "1.234.567", "+3.2%", "✅ Tốt"],
        ["AOV trung bình", "2.890.000đ", "+1.8%", "✅ Tốt"],
        ["Tỷ lệ mua lần 2", "34.5%", "-2.1%", "⚠️ Cần cải thiện"],
        ["NPS Score", "72", "+5pts", "✅ Tốt"],
        ["Churn Rate 30n", "18.3%", "-0.8%", "✅ Cải thiện"]
      ]
    },
    highlight: "💡 Dữ liệu tổng hợp từ 6.000.000 records. Tỷ lệ mua lần 2 giảm nhẹ — cần campaign nurturing cho KH mới.",
    suggestions: ["Xem chi tiết theo kênh →", "Tạo segment cụ thể →", "Phân tích RFM →"]
  }
};


// ── UC2: Segment Builder — Filter & Preview data ──────────────────────────────

const UC2_SEGMENTS = {
  "polo_hanoi_30d": {
    keywords: ["polo", "hà nội", "30 ngày"],
    filters: [
      { icon: "fa-location-dot", label: "Khu vực", value: "Hà Nội" },
      { icon: "fa-shirt", label: "Sản phẩm", value: "Polo (category)" },
      { icon: "fa-calendar", label: "Ngày mua cuối", value: "≥ 30 ngày trước" }
    ],
    json: `{
  "bool": {
    "must": [
      { "term": { "region": "ha_noi" } },
      { "term": { "last_category": "polo" } },
      { "range": {
          "last_purchase_date": {
            "lte": "now-30d/d"
          }
      }}
    ]
  }
}`,
    count: 4872, pct: "0.08%", avg_order: "2.650.000đ", avg_days: 47,
    warning: false,
    rows: [
      ["KH-004821", "Regular", "Hà Nội", "15/11/2024", "2.890.000đ", "HIGH"],
      ["KH-023187", "Regular", "Hà Nội", "05/11/2024", "3.120.000đ", "HIGH"],
      ["KH-071298", "Regular", "Hà Nội", "20/10/2024", "1.980.000đ", "MID"],
      ["KH-034567", "Regular", "Hà Nội", "18/10/2024", "2.450.000đ", "MID"],
      ["KH-089341", "Regular", "Hà Nội", "10/10/2024", "3.670.000đ", "HIGH"],
      ["KH-012309", "Regular", "Hà Nội", "08/10/2024", "1.560.000đ", "LOW"],
      ["KH-045612", "Regular", "Hà Nội", "05/10/2024", "4.230.000đ", "HIGH"],
      ["KH-078921", "Regular", "Hà Nội", "01/10/2024", "2.100.000đ", "MID"]
    ]
  },

  "vip_winback_60d": {
    keywords: ["vip", "win-back", "60 ngày"],
    filters: [
      { icon: "fa-star", label: "Tier KH", value: "VIP (Gold/Platinum)" },
      { icon: "fa-calendar", label: "Ngày mua cuối", value: "≥ 60 ngày trước" },
      { icon: "fa-arrow-rotate-right", label: "Loại campaign", value: "Win-back" }
    ],
    json: `{
  "bool": {
    "must": [
      { "terms": { "tier": ["gold", "platinum"] } },
      { "range": {
          "last_purchase_date": {
            "lte": "now-60d/d"
          }
      }}
    ]
  }
}`,
    count: 1234, pct: "0.02%", avg_order: "5.890.000đ", avg_days: 82,
    warning: false,
    rows: [
      ["KH-001234", "PLATINUM", "TP.HCM", "10/11/2024", "8.500.000đ", "HIGH"],
      ["KH-005678", "GOLD", "Hà Nội", "08/11/2024", "6.200.000đ", "HIGH"],
      ["KH-009012", "PLATINUM", "TP.HCM", "05/11/2024", "9.100.000đ", "HIGH"],
      ["KH-003456", "GOLD", "Đà Nẵng", "01/11/2024", "5.300.000đ", "HIGH"],
      ["KH-007890", "GOLD", "Hà Nội", "28/10/2024", "4.800.000đ", "HIGH"],
      ["KH-011234", "PLATINUM", "TP.HCM", "20/10/2024", "11.200.000đ", "HIGH"],
      ["KH-002345", "GOLD", "Hải Phòng", "15/10/2024", "5.700.000đ", "MID"],
      ["KH-006789", "GOLD", "Cần Thơ", "10/10/2024", "4.100.000đ", "MID"]
    ]
  },

  "new_kh_oct": {
    keywords: ["mới", "tháng 10", "lần 2"],
    filters: [
      { icon: "fa-calendar-plus", label: "Ngày đăng ký", value: "Tháng 10/2024" },
      { icon: "fa-cart-shopping", label: "Số đơn hàng", value: "= 1 (chưa mua lần 2)" }
    ],
    json: `{
  "bool": {
    "must": [
      { "range": {
          "registration_date": {
            "gte": "2024-10-01",
            "lte": "2024-10-31"
          }
      }},
      { "term": { "order_count": 1 } }
    ]
  }
}`,
    count: 8934, pct: "0.15%", avg_order: "1.240.000đ", avg_days: 65,
    warning: false,
    rows: [
      ["KH-120001", "Mới", "TP.HCM", "22/10/2024", "980.000đ", "LOW"],
      ["KH-120045", "Mới", "Hà Nội", "18/10/2024", "1.450.000đ", "LOW"],
      ["KH-120123", "Mới", "Đà Nẵng", "15/10/2024", "2.100.000đ", "MID"],
      ["KH-120234", "Mới", "TP.HCM", "12/10/2024", "760.000đ", "LOW"],
      ["KH-120345", "Mới", "Cần Thơ", "10/10/2024", "1.890.000đ", "MID"],
      ["KH-120456", "Mới", "Hà Nội", "07/10/2024", "1.200.000đ", "LOW"],
      ["KH-120567", "Mới", "TP.HCM", "05/10/2024", "3.400.000đ", "MID"],
      ["KH-120678", "Mới", "Huế", "02/10/2024", "890.000đ", "LOW"]
    ]
  },

  "nu_dam_hcm": {
    keywords: ["nữ", "đầm", "hồ chí minh", "tp.hcm", "25", "35"],
    filters: [
      { icon: "fa-venus", label: "Giới tính", value: "Nữ" },
      { icon: "fa-child", label: "Độ tuổi", value: "25–35 tuổi" },
      { icon: "fa-location-dot", label: "Khu vực", value: "TP.Hồ Chí Minh" },
      { icon: "fa-shirt", label: "Sản phẩm", value: "Đầm (category)" }
    ],
    json: `{
  "bool": {
    "must": [
      { "term": { "gender": "female" } },
      { "range": { "age": { "gte": 25, "lte": 35 } } },
      { "term": { "city": "ho_chi_minh" } },
      { "term": { "last_category": "dress" } }
    ]
  }
}`,
    count: 6721, pct: "0.11%", avg_order: "2.120.000đ", avg_days: 38,
    warning: false,
    rows: [
      ["KH-201234", "Regular", "TP.HCM - Q1",  "18/01/2025", "1.890.000đ", "MID"],
      ["KH-201345", "Regular", "TP.HCM - Q3",  "15/01/2025", "2.450.000đ", "HIGH"],
      ["KH-201456", "Regular", "TP.HCM - BT",  "12/01/2025", "3.100.000đ", "HIGH"],
      ["KH-201567", "Regular", "TP.HCM - Q7",  "10/01/2025", "1.560.000đ", "MID"],
      ["KH-201678", "Regular", "TP.HCM - PN",  "08/01/2025", "2.890.000đ", "HIGH"],
      ["KH-201789", "Regular", "TP.HCM - Q10", "05/01/2025", "1.230.000đ", "MID"],
      ["KH-201890", "Regular", "TP.HCM - Q2",  "02/01/2025", "4.100.000đ", "HIGH"],
      ["KH-201901", "Regular", "TP.HCM - GV",  "30/12/2024", "980.000đ", "LOW"]
    ]
  },

  "birthday_month": {
    keywords: ["sinh nhật", "tháng này", "ưu đãi"],
    filters: [
      { icon: "fa-cake-candles", label: "Sinh nhật", value: "Tháng 1/2025" },
      { icon: "fa-gift", label: "Nhận ưu đãi SN", value: "Chưa nhận" }
    ],
    json: `{
  "bool": {
    "must": [
      { "script": {
          "script": "doc['birthday_month'].value == 1"
      }},
      { "term": { "birthday_offer_sent": false } }
    ]
  }
}`,
    count: 412, pct: "0.007%", avg_order: "2.340.000đ", avg_days: 28,
    warning: true,
    rows: [
      ["KH-301001", "Silver", "Hà Nội", "03/01/2025", "2.100.000đ", "MID"],
      ["KH-301045", "Gold", "TP.HCM", "30/12/2024", "4.500.000đ", "HIGH"],
      ["KH-301123", "Regular", "Đà Nẵng", "28/12/2024", "890.000đ", "LOW"],
      ["KH-301234", "Silver", "Hà Nội", "25/12/2024", "1.760.000đ", "MID"],
      ["KH-301345", "Regular", "Cần Thơ", "20/12/2024", "1.200.000đ", "LOW"],
      ["KH-301456", "Gold", "TP.HCM", "15/12/2024", "3.800.000đ", "HIGH"],
      ["KH-301567", "Regular", "Hải Phòng", "10/12/2024", "980.000đ", "LOW"],
      ["KH-301678", "Silver", "Huế", "05/12/2024", "2.300.000đ", "MID"]
    ]
  },

  "default": {
    filters: [
      { icon: "fa-filter", label: "Điều kiện", value: "Tùy chỉnh từ mô tả" }
    ],
    json: `{
  "bool": {
    "must": [
      { "match": { "description": "custom_query" } }
    ]
  }
}`,
    count: 3241, pct: "0.054%", avg_order: "2.100.000đ", avg_days: 45,
    warning: false,
    rows: [
      ["KH-999001", "Regular", "TP.HCM", "10/01/2025", "1.890.000đ", "MID"],
      ["KH-999002", "Regular", "Hà Nội", "08/01/2025", "2.340.000đ", "HIGH"],
      ["KH-999003", "Regular", "Đà Nẵng", "05/01/2025", "1.120.000đ", "LOW"],
      ["KH-999004", "Silver", "Hà Nội", "02/01/2025", "3.780.000đ", "HIGH"],
      ["KH-999005", "Regular", "TP.HCM", "30/12/2024", "960.000đ", "LOW"],
      ["KH-999006", "Regular", "Cần Thơ", "28/12/2024", "1.560.000đ", "MID"],
      ["KH-999007", "Gold", "TP.HCM", "25/12/2024", "5.200.000đ", "HIGH"],
      ["KH-999008", "Regular", "Hải Phòng", "20/12/2024", "1.780.000đ", "MID"]
    ]
  }
};


// ── UC7: Content Recommender — Draft content templates ────────────────────────

const UC7_CONTENT_TEMPLATES = {
  "winback": {
    "ZNS": {
      A: `Chào [Tên KH] 👋

YODY nhớ bạn lắm! Đã lâu rồi mình chưa gặp nhau nhỉ?

🎁 Quà tặng dành riêng cho bạn:
→ Giảm 20% đơn hàng tiếp theo
→ Miễn phí vận chuyển toàn quốc
→ Ưu đãi hết hạn: 7 ngày

👗 Bộ sưu tập mới đang chờ bạn khám phá!
[Xem ngay] → yody.vn/comeback`,
      B: `[Tên KH] ơi, YODY có tin vui! 🎉

Chúng mình vừa ra mắt BST mới cực đẹp — và bạn được ưu tiên xem trước!

✨ Voucher đặc biệt: COMEBACK20
→ Giảm ngay 20% + free ship
→ Áp dụng đến hết tuần này

Đừng để bỏ lỡ nhé! 💙`
    },
    "SMS": {
      A: `YODY: [TenKH] oi, nho ban qua! Qua tang RIENG 20% off + free ship cho don tiep theo. Ma: WINBACK20. HH: 7 ngay. Chi tiet: yody.vn/wb`,
      B: `[YODY] Chao mung ban tro lai! Uu dai 20% BST moi xuat hien - ma COMEBACK20. Shop ngay: yody.vn`
    },
    "Email": {
      A: `Subject: [Tên KH], chúng mình nhớ bạn lắm! 💙

---
Xin chào [Tên KH],

Đã một thời gian rồi bạn chưa ghé thăm YODY. Chúng mình thực sự nhớ bạn!

Để chào đón bạn trở lại, YODY gửi tặng bạn:

🎁 PHIẾU QUÀ TẶNG CÁ NHÂN
▸ Giảm 20% toàn bộ đơn hàng
▸ Miễn phí vận chuyển toàn quốc  
▸ Hiệu lực: 7 ngày kể từ hôm nay

Mã ưu đãi: COMEBACK-[ID KH]

[Khám phá BST mới →]

Thân ái,
Team YODY 💙`,
      B: `Subject: BST Xuân 2025 đã về — và bạn được xem trước! 🌸

---
[Tên KH] thân mến,

YODY vừa ra mắt Bộ sưu tập Xuân 2025 với hơn 200 thiết kế mới!

Bạn là khách hàng thân thiết nên YODY muốn bạn được trải nghiệm trước.

[Xem BST mới ngay →]

P/S: Dùng mã SPRING25 để được giảm 15% toàn đơn nhé!`
    },
    "Push": {
      A: `YODY nhớ bạn! 🌟 Voucher 20% đang chờ — mở ngay để nhận.`,
      B: `BST Xuân 2025 vừa ra mắt! Bạn được xem trước 🌸 Tap để khám phá.`
    }
  },

  "upsell": {
    "ZNS": {
      A: `Chào [Tên KH]! 🛍️

Dựa trên lần mua trước, YODY nghĩ bạn sẽ thích:

✨ GỢI Ý RIÊNG CHO BẠN:
→ Áo khoác YODY phù hợp với polo bạn vừa mua
→ Combo tiết kiệm thêm 15%
→ Chỉ còn 12 chiếc size M!

[Xem combo ngay] → yody.vn/combo`,
      B: `[Tên KH], hoàn thiện outfit của bạn! 👔

Polo YODY rất hợp với áo khoác mùa đông mới nhất.

💡 Combo gợi ý:
• Polo (đã mua) + Áo khoác → tiết kiệm 15%
• Hàng có hạn — chỉ còn hôm nay!

[Mua ngay →]`
    },
    "SMS": {
      A: `YODY: [TenKH] oi! Combo polo + ao khoac moi, giam them 15%. Chi con it hang - dat ngay: yody.vn/combo`,
      B: `[YODY] Goi y rieng cho [TenKH]: Ao khoac huyen thoai hop voi polo ban da mua. -15% khi mua combo. Xem: yody.vn/upsell`
    },
    "Email": {
      A: `Subject: [Tên KH], hoàn thiện outfit mùa đông của bạn! ❄️

---
Xin chào [Tên KH],

Chúng mình nhận thấy bạn yêu thích dòng Polo của YODY. 

Và tin vui là — bộ sưu tập áo khoác mùa đông 2025 vừa về hàng, cực kỳ phù hợp để phối cùng!

🎯 GỢI Ý COMBO RIÊNG CHO BẠN:
▸ Polo (yêu thích của bạn) + Áo khoác Winter 2025
▸ Tiết kiệm 15% khi mua combo
▸ Size của bạn còn đủ hàng

[Xem combo ngay →]`,
      B: `Subject: Style guide: 5 cách phối Polo YODY đẹp nhất mùa đông ❄️

---
[Tên KH] thân mến,

Đội ngũ stylist YODY đã tạo riêng 5 gợi ý phối đồ cho bạn!

[Xem style guide →] | [Shop combo →]`
    },
    "Push": {
      A: `Hoàn thiện outfit với áo khoác mới! 🧥 Combo từ polo bạn đã mua — giảm 15%.`,
      B: `5 cách phối polo cực đẹp mùa đông — YODY style guide mới! 📖`
    }
  },

  "birthday": {
    "ZNS": {
      A: `🎂 Chúc mừng sinh nhật [Tên KH]!

YODY gửi tặng bạn quà đặc biệt nhân ngày vui:

🎁 SINH NHẬT BONUS:
→ Giảm 25% toàn đơn — chỉ dành cho bạn!
→ Miễn phí gói quà sang trọng
→ Hiệu lực: đúng ngày sinh nhật + 3 ngày

Mã quà: BDAY-[ID]

Chúc bạn ngày sinh nhật thật vui và ý nghĩa! 💙
Team YODY`,
      B: `Happy Birthday [Tên KH]! 🎉🎈

YODY biết bạn xứng đáng được nhận điều tuyệt vời nhất!

🌟 Quà SN từ chúng mình:
• 25% OFF tất cả sản phẩm
• Free gift wrapping đẹp như của hàng
• Hôm nay và 3 ngày tới!

[Nhận quà ngay →]`
    },
    "SMS": {
      A: `[YODY] Happy Birthday [TenKH]! 🎂 Qua tang SN: giam 25% + free goi qua. Ma: BDAY25. HH: 3 ngay. Mua tai: yody.vn`,
      B: `YODY chuc mung SN [TenKH]! Uu dai doc quyen: -25% va mien phi ship. Dung ma: BIRTHDAY yody.vn`
    },
    "Email": {
      A: `Subject: 🎂 Happy Birthday [Tên KH] — Quà sinh nhật từ YODY đang chờ bạn!

---
[Tên KH] thân mến,

Nhân ngày sinh nhật đặc biệt của bạn, toàn bộ team YODY gửi lời chúc mừng nồng nhiệt nhất!

🎁 QUÀ TẶNG SINH NHẬT ĐẶC BIỆT:
▸ Giảm 25% tất cả sản phẩm
▸ Miễn phí gói quà cao cấp
▸ Priority shipping — nhận hàng trong 24h
▸ Hiệu lực: 3 ngày kể từ ngày sinh nhật

Mã ưu đãi cá nhân: BDAY-[ID KH]

Chúc bạn một ngày sinh nhật tràn ngập niềm vui và hạnh phúc! 💙

Thân ái,
Team YODY 🌟`,
      B: `Subject: 🌟 [Tên KH] ơi, YODY có món quà bí mật cho sinh nhật bạn!

---
Bật mí: quà của bạn sẽ được gói cực kỳ xinh xắn!

[Khám phá quà sinh nhật →]`
    },
    "Push": {
      A: `🎂 Happy Birthday [Tên KH]! Quà 25% OFF đang chờ — mở app để nhận ngay!`,
      B: `YODY gửi quà sinh nhật bí mật cho bạn! 🎁 Tap để mở hộp quà...`
    }
  },

  "promo": {
    "ZNS": {
      A: `⚡ FLASH SALE — Chỉ 24 giờ!

[Tên KH] ơi, đây là deal HOT nhất tháng:

🔥 KHUYẾN MÃI SỐC:
→ Giảm đến 50% toàn bộ BST
→ Thêm 10% khi mua từ 2 sản phẩm
→ HẾT HẠN: Ngày mai lúc 23:59

[ĐẶT NGAY →] yody.vn/flash`,
      B: `[Tên KH], sale đã BẮT ĐẦU! 🛍️

• Off đến 50% sản phẩm chọn lọc
• Free ship đơn từ 500k
• Voucher thêm 10%: EXTRA10

Nhanh tay kẻo hết! ⏰`
    },
    "SMS": {
      A: `[YODY] FLASH SALE 24h! Giam den 50% + free ship. [TenKH] dung them ma EXTRA10 giam them 10%. Mua: yody.vn/flash`,
      B: `YODY SALE SOC! [TenKH] off 50% BST chon loc chi hom nay. Nhanh tay: yody.vn/sale`
    },
    "Email": {
      A: `Subject: ⚡ [Tên KH] — FLASH SALE 24H: Giảm đến 50% BST YODY!

---
[Tên KH] thân mến,

YODY Flash Sale chỉ diễn ra trong 24 giờ — và bạn là người đầu tiên được thông báo!

🔥 ƯU ĐÃI FLASH SALE:
▸ Giảm đến 50% toàn bộ bộ sưu tập
▸ Mua 2 sản phẩm trở lên: giảm thêm 10%
▸ Miễn phí vận chuyển đơn từ 500.000đ
▸ Kết thúc: 23:59 hôm nay

[MUA NGAY →]

Hàng có hạn — nhanh tay để không bỏ lỡ nhé!`,
      B: `Subject: 🛒 Giỏ hàng của bạn đang chờ! Thêm 10% OFF ngay hôm nay

---
[Tên KH] ơi, Flash Sale đang diễn ra!

[Tiếp tục mua sắm →]`
    },
    "Push": {
      A: `⚡ FLASH SALE bắt đầu! Giảm 50% chỉ hôm nay — [Tên KH] mua ngay đi!`,
      B: `🔥 Deal HOT: BST YODY giảm 50% trong 24h! Còn 6 tiếng — mở app ngay!`
    }
  },

  "loyalty": {
    "ZNS": {
      A: `Chào [Tên KH] — VIP Member của YODY! ⭐

Cảm ơn bạn đã đồng hành cùng YODY trong suốt thời gian qua.

🏆 PHẦN THƯỞNG VIP THÁNG NÀY:
→ 2.500 điểm thưởng đã được cộng vào tài khoản
→ Ưu đãi sinh nhật sắp tới: 30% OFF
→ Early access BST mới tháng 2

[Xem quyền lợi VIP →]`,
      B: `[Tên KH], bạn thật tuyệt vời! 💙

YODY xin gửi lời cảm ơn chân thành vì sự trung thành của bạn.

🌟 QUÀ TRI ÂN THÁNG 1:
• Điểm thưởng x2 cho mọi đơn hàng
• Free shipping vô hạn cả tháng
• Preview độc quyền BST Tết 2025

Bạn xứng đáng được nhận điều tốt nhất! ✨`
    },
    "SMS": {
      A: `[YODY-VIP] [TenKH], cam on ban! 2500 diem thuong vua duoc cong. Xem quyen loi VIP: yody.vn/vip`,
      B: `YODY tri an [TenKH] - VIP Member! Diem x2 + free ship ca thang. Chi tiet: yody.vn/loyalty`
    },
    "Email": {
      A: `Subject: ⭐ [Tên KH] — Cảm ơn bạn đã là VIP Member của YODY!

---
[Tên KH] thân mến,

Bạn đã là một phần không thể thiếu của gia đình YODY. Cảm ơn bạn rất nhiều!

🏆 PHẦN THƯỞNG THÁNG NÀY DÀNH CHO BẠN:
▸ 2.500 điểm thưởng đã cộng vào tài khoản
▸ Nhân đôi điểm cho mọi đơn hàng trong tháng 1
▸ Miễn phí vận chuyển không giới hạn
▸ Early access BST Tết 2025 (ngày 15/1)
▸ Ưu đãi sinh nhật 30% OFF (nếu có)

[Xem tài khoản VIP →]

Thân ái và trân trọng,
Team YODY 💙`,
      B: `Subject: 🎊 [Tên KH], bạn vừa lên hạng PLATINUM! Xin chúc mừng!

---
Chúc mừng! Bạn đã đạt hạng PLATINUM — cao nhất trong hệ thống thành viên YODY.

[Khám phá quyền lợi Platinum →]`
    },
    "Push": {
      A: `⭐ [Tên KH], 2.500 điểm thưởng vừa được cộng! Xem chi tiết tài khoản VIP.`,
      B: `🏆 Bạn sắp lên hạng VIP mới! Còn 1 đơn hàng nữa thôi — mua ngay!`
    }
  }
};


// ── UC8: Approval Workflow — Campaign data mẫu ───────────────────────────────

const UC8_SAMPLE_CAMPAIGNS = [
  {
    id: "CP-2025-001",
    name: "Win-back KH VIP 60 ngày",
    status: "pending",
    segment: "VIP Win-back 60 ngày",
    segment_count: 1234,
    channel: "ZNS Zalo",
    goal: "Win-back",
    content_variant: "Biến thể A",
    content: `Chào [Tên KH] 👋\n\nYODY nhớ bạn lắm! Đã lâu rồi mình chưa gặp nhau nhỉ?\n\n🎁 Quà tặng dành riêng cho bạn:\n→ Giảm 20% đơn hàng tiếp theo\n→ Miễn phí vận chuyển toàn quốc\n→ Ưu đãi hết hạn: 7 ngày\n\n[Xem ngay] → yody.vn/comeback`,
    submitter: "Nguyễn Thị Mai",
    submit_time: "Hôm nay, 09:15",
    estimated_reach: "1.234 KH",
    estimated_budget: "1.850.000đ",
    notes: "",
    reviewer: null,
    review_note: ""
  },
  {
    id: "CP-2025-002",
    name: "Flash Sale Tháng 1 - SMS",
    status: "pending",
    segment: "All Active KH",
    segment_count: 45670,
    channel: "SMS",
    goal: "Flash Sale",
    content_variant: "Biến thể B",
    content: `YODY SALE SOC! [TenKH] off 50% BST chon loc chi hom nay. Nhanh tay: yody.vn/sale`,
    submitter: "Trần Văn Dũng",
    submit_time: "Hôm nay, 10:30",
    estimated_reach: "45.670 KH",
    estimated_budget: "22.835.000đ",
    notes: "Cần gửi trước 12:00 để kịp flash sale buổi chiều.",
    reviewer: null,
    review_note: ""
  },
  {
    id: "CP-2025-003",
    name: "Birthday Campaign - Tháng 1",
    status: "pending",
    segment: "KH sinh nhật tháng 1",
    segment_count: 412,
    channel: "ZNS Zalo",
    goal: "Birthday",
    content_variant: "Biến thể A",
    content: `🎂 Chúc mừng sinh nhật [Tên KH]!\n\nYODY gửi tặng bạn quà đặc biệt nhân ngày vui:\n🎁 Giảm 25% toàn đơn — Mã: BDAY25\n→ Hiệu lực: 3 ngày`,
    submitter: "Lê Thị Hằng",
    submit_time: "Hôm qua, 16:45",
    estimated_reach: "412 KH",
    estimated_budget: "618.000đ",
    notes: "",
    reviewer: null,
    review_note: ""
  },
  {
    id: "CP-2025-004",
    name: "Cross-sell Áo khoác cho KH Polo",
    status: "approved",
    segment: "KH mua Polo - chưa mua AK",
    segment_count: 9234,
    channel: "Email",
    goal: "Upsell",
    content_variant: "Biến thể A",
    content: `Chào [Tên KH],\n\nChúng mình nhận thấy bạn yêu thích dòng Polo của YODY.\n\n🎯 GỢI Ý COMBO RIÊNG:\n• Polo + Áo khoác Winter 2025\n• Tiết kiệm 15% khi mua combo`,
    submitter: "Phạm Thu Hương",
    submit_time: "02/01/2025, 11:00",
    estimated_reach: "9.234 KH",
    estimated_budget: "0đ (Email)",
    notes: "",
    reviewer: "Nguyễn Văn Khoa (MKT Lead)",
    review_note: "Nội dung tốt, gửi ngay!"
  },
  {
    id: "CP-2025-005",
    name: "Loyalty Reward VIP - Tháng 1",
    status: "approved",
    segment: "VIP Gold/Platinum",
    segment_count: 3456,
    channel: "ZNS Zalo + Email",
    goal: "Loyalty",
    content_variant: "Biến thể A",
    content: `Chào [Tên KH] — VIP Member của YODY! ⭐\n\nCảm ơn bạn đã đồng hành...\n→ 2.500 điểm thưởng đã cộng\n→ Early access BST mới tháng 2`,
    submitter: "Vũ Minh Châu",
    submit_time: "01/01/2025, 09:00",
    estimated_reach: "3.456 KH",
    estimated_budget: "5.184.000đ",
    notes: "",
    reviewer: "Nguyễn Văn Khoa (MKT Lead)",
    review_note: "Chương trình tri ân tốt. Approved!"
  },
  {
    id: "CP-2025-006",
    name: "Winback KH Churn > 90 ngày",
    status: "rejected",
    segment: "KH inactive 90+ ngày",
    segment_count: 23456,
    channel: "SMS",
    goal: "Win-back",
    content_variant: "Biến thể B",
    content: `[YODY] [TenKH] lau roi chua mua! Giam 30% hom nay. Ma: BACK30. yody.vn/wb`,
    submitter: "Nguyễn Thị Mai",
    submit_time: "30/12/2024, 14:20",
    estimated_reach: "23.456 KH",
    estimated_budget: "35.184.000đ",
    notes: "",
    reviewer: "Nguyễn Văn Khoa (MKT Lead)",
    review_note: "Ngân sách quá cao. Cần chia nhỏ segment và test A/B trước. Revise lại."
  },
  {
    id: "CP-2025-007",
    name: "Chào mừng KH mới tháng 10",
    status: "sent",
    segment: "KH mới Tháng 10",
    segment_count: 8934,
    channel: "ZNS Zalo",
    goal: "Onboarding",
    content_variant: "Biến thể A",
    content: `Chào mừng [Tên KH] đến với YODY! 🎉\n\nBạn vừa gia nhập gia đình YODY với hơn 1 triệu thành viên!\n→ Ưu đãi chào mừng: -15% đơn đầu tiên`,
    submitter: "Trần Văn Dũng",
    submit_time: "15/12/2024, 10:00",
    estimated_reach: "8.934 KH",
    estimated_budget: "13.401.000đ",
    notes: "",
    reviewer: "Nguyễn Văn Khoa (MKT Lead)",
    review_note: "Approved. Gửi đúng schedule.",
    sent_time: "15/12/2024, 14:00",
    sent_result: "Open rate: 68.4% | CTR: 12.3% | Conversion: 4.1%"
  },
  {
    id: "CP-2025-008",
    name: "Nữ 25-35 TP.HCM - Đầm Tết",
    status: "sent",
    segment: "Nữ 25-35 TP.HCM",
    segment_count: 6721,
    channel: "ZNS Zalo",
    goal: "Promo",
    content_variant: "Biến thể A",
    content: `Chào [Tên KH]! ✨\n\nBST Đầm Tết 2025 đã về!\n→ Giảm 15% khi đặt trước 31/1\n→ Free ship toàn quốc`,
    submitter: "Lê Thị Hằng",
    submit_time: "20/12/2024, 09:30",
    estimated_reach: "6.721 KH",
    estimated_budget: "10.082.000đ",
    notes: "",
    reviewer: "Nguyễn Văn Khoa (MKT Lead)",
    review_note: "Nội dung seasonal tốt!",
    sent_time: "21/12/2024, 10:00",
    sent_result: "Open rate: 72.1% | CTR: 15.8% | Conversion: 5.6%"
  }
];
