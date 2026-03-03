const path = require('path');

module.exports = {
  mode: 'development', // Chế độ dev để dễ debug
  entry: './src/index.ts', // Điểm bắt đầu của ứng dụng
  module: {
    rules: [
      {
        test: /\.ts$/, // Tìm tất cả các file .ts
        use: 'ts-loader', // Dùng ts-loader để biên dịch
        exclude: /node_modules/,
      },
    ],
  },
  resolve: {
    extensions: ['.ts', '.js'], // Giúp webpack hiểu được cả file ts và js
  },
  output: {
    filename: 'bundle.js', // Tên file kết quả sau khi đóng gói
    path: path.resolve(__dirname, 'dist'), // Xuất ra thư mục dist
    publicPath: 'dist'
  },
  devtool: 'inline-source-map', // Giúp bạn debug code TS trong trình duyệt
};