import { GameController } from "./controllers/GameController";
import { GameUI } from "./views/GameUI";

document.addEventListener("DOMContentLoaded", () => {
    // 1. Khởi tạo UI (truyền ID của thẻ div chính trong index.html)
    // Lưu ý: Đảm bảo trong index.html bạn có <div id="game-board"></div> 
    // Nếu bạn đang dùng id="app" thì sửa chuỗi bên dưới thành "app"
    const ui = new GameUI("game-board"); 

    // 2. Khởi tạo Controller
    const game = new GameController(ui, 10);

    // 3. Khởi chạy (Hiện màn hình Login)
    game.init();
});