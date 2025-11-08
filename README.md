# 🦥 Học Cùng Lười - Nền Tảng Học Tập Cho Trẻ Em

Một trang web học tập sáng tạo và thú vị dành cho trẻ em với linh vật chú lười đáng yêu!

## 🌟 Tính Năng

- **Giao diện thân thiện với trẻ em**: Màu sắc tươi sáng, font chữ dễ đọc, và nhiều biểu tượng vui nhộn
- **Linh vật dễ thương**: Chú lười sẽ đồng hành cùng các bạn nhỏ trong suốt hành trình học tập
- **Nhiều khóa học đa dạng**:
  - 🔢 Toán Học Vui Vẻ
  - 📖 Tiếng Việt Vui Nhộn
  - 🔬 Khoa Học Thú Vị
  - 🇬🇧 Tiếng Anh Cơ Bản
- **Cấu trúc bài học khoa học**: Mỗi bài học bao gồm:
  - Lý thuyết
  - Bài tập ngắn
  - Lý thuyết bổ sung
  - Bài tập thực hành
  - Kiểm tra tổng kết
- **Hiệu ứng animation hấp dẫn**:
  - Confetti khi trả lời đúng
  - Sparkles bay lượn
  - Floating mascot
  - Smooth transitions
  - Hover effects

## 🚀 Cách Sử Dụng

### Mở trang web

Chỉ cần mở file `index.html` trong trình duyệt web:

1. Double-click vào file `index.html`
2. Hoặc kéo thả file vào trình duyệt
3. Hoặc chạy với local server:
   ```bash
   # Sử dụng Python
   python -m http.server 8000

   # Hoặc Node.js
   npx serve
   ```

### Điều hướng

- **Trang chủ**: Hiển thị danh sách các khóa học
- **Click vào khóa học**: Xem danh sách bài giảng
- **Click vào bài giảng**: Học chi tiết với lý thuyết và bài tập
- **Nút "Quay lại"**: Quay về trang trước
- **Phím ESC**: Cũng có thể dùng để quay lại

### Tương tác

- **Click vào đáp án**: Xem kết quả ngay lập tức (✅ = đúng)
- **Click vào chú lười**: Nhận thông điệp động viên
- **Hover các thẻ**: Xem hiệu ứng animation

## 📁 Cấu Trúc File

```
hoc-cung-luoi/
├── index.html      # Trang HTML chính
├── style.css       # Stylesheet với animations
├── app.js          # JavaScript logic
├── data.js         # Dữ liệu khóa học và bài giảng
└── README.md       # File hướng dẫn này
```

## 🎨 Tính Năng Nổi Bật

### Thiết Kế
- Gradient backgrounds
- Responsive design
- Màu sắc tươi sáng, phù hợp với trẻ em
- Icon và emoji sinh động

### Animation
- Bounce effects
- Slide in/out transitions
- Floating elements
- Confetti celebrations
- Sparkle effects
- Loading animations

### Tương Tác
- Click handlers
- Hover effects
- Keyboard navigation (ESC key)
- Speech bubbles
- Progress tracking

## 🔧 Tùy Chỉnh

### Thêm Khóa Học Mới

Mở file `data.js` và thêm object mới vào array `coursesData`:

```javascript
{
    id: 5,
    title: "Tên Khóa Học",
    description: "Mô tả khóa học",
    icon: "🎨", // Emoji icon
    color: "#FF6B9D", // Màu chủ đạo
    lessons: [
        // Danh sách bài học
    ]
}
```

### Thêm Bài Học Mới

Trong mỗi khóa học, thêm lesson mới:

```javascript
{
    id: 1,
    title: "Tên Bài Học",
    description: "Mô tả bài học",
    sections: [
        {
            type: "theory", // hoặc "exercise", "test"
            title: "Tiêu đề",
            icon: "📚",
            content: `HTML content here`
        }
    ]
}
```

### Thay Đổi Màu Sắc

Sửa trong file `style.css`:

```css
/* Gradient chính */
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);

/* Màu header */
background: linear-gradient(135deg, #FF6B9D 0%, #FFA06B 100%);
```

## 🌈 Trải Nghiệm Người Dùng

- **Trẻ 4-8 tuổi**: Giao diện trực quan, dễ sử dụng
- **Phụ huynh**: Có thể theo dõi tiến độ học của con
- **Giáo viên**: Có thể tùy chỉnh nội dung bài học

## 📱 Responsive

Trang web hoạt động tốt trên:
- Desktop
- Tablet
- Mobile

## 🎯 Mục Tiêu Giáo Dục

- Học qua chơi (Gamification)
- Tương tác tích cực
- Phản hồi ngay lập tức
- Động viên khích lệ
- Học tập theo tốc độ riêng

## 🤝 Đóng Góp

Bạn có thể mở rộng dự án bằng cách:
- Thêm nhiều khóa học hơn
- Tạo hệ thống tracking tiến độ
- Thêm sound effects
- Tích hợp local storage để lưu tiến độ
- Thêm mini games
- Tạo chế độ dark mode

## 📄 License

Dự án này được tạo ra với mục đích giáo dục và phi lợi nhuận.

---

Chúc các bạn nhỏ học vui vẻ cùng chú Lười! 🦥✨
