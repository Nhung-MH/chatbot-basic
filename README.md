# Excel Chatbot

A simple chatbot application that can generate Excel files on request and allow users to download them.

## Chức năng

- Giao diện trò chuyện thân thiện với người dùng
- Tự động tạo file Excel khi người dùng yêu cầu
- Cho phép người dùng tải xuống file Excel đã tạo

## Cài đặt

1. Cài đặt các gói phụ thuộc:

```bash
pip install -r requirements.txt
```

2. Chạy ứng dụng:

```bash
python app.py
```

3. Mở trình duyệt web và truy cập:

```
http://localhost:5000
```

## Cách sử dụng

1. Nhập "xin chào" để bắt đầu hội thoại
2. Nhập "xuất file excel" để tạo và tải xuống file Excel
3. Nhấp vào liên kết tải xuống để lưu file Excel

## Cấu trúc thư mục

```
Chatbot/
├── app.py              # Main Flask application
├── requirements.txt    # Python dependencies
├── excel_files/        # Directory for storing generated Excel files
├── static/             # Static assets
│   ├── css/            # CSS files
│   │   └── style.css   # Main stylesheet
│   └── js/             # JavaScript files
│       └── script.js   # Main JS functionality
└── templates/          # HTML templates
    └── index.html      # Main chatbot interface
```
