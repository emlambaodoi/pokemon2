import { GameController } from "./controllers/GameController";
import { GameUI } from "./views/GameUI";
document.addEventListener("DOMContentLoaded", () => {
    const ui = new GameUI("game-board");
    const game = new GameController(ui, 10);
    game.startGame();
});
//# sourceMappingURL=index.js.map