import { CardState } from "../models/Card";
export class GameUI {
    constructor(containerId) {
        const element = document.getElementById(containerId);
        if (!element)
            throw new Error(`Element with id ${containerId} not found`);
        this.container = element;
    }
    clearBoard() {
        this.container.innerHTML = "";
    }
    renderBoard(cards) {
        this.clearBoard();
        const fragment = document.createDocumentFragment();
        cards.forEach(card => {
            const cardElement = document.createElement("div");
            cardElement.className = "card";
            cardElement.dataset.id = card.id.toString();
            cardElement.innerHTML = `
                <div class="card-inner">
                    <div class="card-front">
                        <span>?</span> 
                    </div>
                    <div class="card-back">
                        <img src="${card.image}" alt="Pokemon">
                    </div>
                </div>
            `;
            card.element = cardElement;
            fragment.appendChild(cardElement);
        });
        this.container.appendChild(fragment);
    }
    updateCardVisual(card) {
        if (!card.element)
            return;
        card.element.classList.remove("flipped", "matched");
        if (card.state === CardState.FLIPPED) {
            card.element.classList.add("flipped");
        }
        else if (card.state === CardState.MATCHED) {
            card.element.classList.add("flipped", "matched");
        }
    }
    showVictoryMessage() {
        setTimeout(() => {
            alert("Chúc mừng! Bạn đã hoàn thành trò chơi.");
        }, 500);
    }
}
//# sourceMappingURL=GameUI.js.map