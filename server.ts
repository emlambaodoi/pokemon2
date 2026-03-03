// server.ts - File khởi chạy server (Backend)
// Đáp ứng kiến thức Slide 8: Nodejs & Express
import express, { Request, Response } from 'express';
import path from 'path';

// Khởi tạo ứng dụng Express
const app = express();
const PORT = 3000;

// Cấu hình để server hiểu và phục vụ các file tĩnh (CSS, JS, Ảnh)
// Phải trỏ đúng vào thư mục chứa file biên dịch (dist) và source (src)
app.use('/dist', express.static(path.join(__dirname, 'dist')));
app.use('/src', express.static(path.join(__dirname, 'src')));

// Route trang chủ: Khi vào localhost:3000 sẽ trả về file index.html
app.get('/', (req: Request, res: Response) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// Bắt đầu lắng nghe tại cổng 3000
app.listen(PORT, () => {
    console.log(`Server đang chạy tại: http://localhost:${PORT}`);
    console.log(`Bấm Ctrl + C để dừng server.`);
});