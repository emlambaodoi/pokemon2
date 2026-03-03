import { Card, CardState } from "../models/Card";
import { shuffleArray } from "../utils";
export class GameController {
    constructor(ui, totalPairs = 10) {
        this.cards = [];
        this.firstCard = null;
        this.isLocked = false;
        this.matchedPairs = 0;
        this.ui = ui;
        this.totalPairs = totalPairs;
    }
    async startGame() {
        this.resetGame();
        try {
            const pokemonData = await this.fetchPokemons(this.totalPairs);
            this.cards = this.generateCards(pokemonData);
            this.ui.renderBoard(this.cards);
            this.previewCards();
        }
        catch (error) {
            console.error("Failed to start game:", error);
            alert("Có lỗi khi tải dữ liệu game!");
        }
    }
    resetGame() {
        this.cards = [];
        this.firstCard = null;
        this.isLocked = false;
        this.matchedPairs = 0;
        this.ui.clearBoard();
    }
    previewCards() {
        this.isLocked = true;
        this.cards.forEach(card => {
            card.flip();
            this.ui.updateCardVisual(card);
        });
        setTimeout(() => {
            this.cards.forEach(card => {
                card.close();
                this.ui.updateCardVisual(card);
            });
            this.isLocked = false;
            this.attachEvents();
        }, 6000);
    }
    async fetchPokemons(amount) {
        const data = [];
        for (let i = 0; i < amount; i++) {
            const randomId = Math.floor(Math.random() * 100) + 1;
            try {
                const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${randomId}`);
                const json = await res.json();
                data.push({
                    id: i,
                    name: json.name,
                    image: json.sprites.front_default,
                    type: json.types[0].type.name
                });
            }
            catch (err) {
                console.error("Fetch error:", err);
            }
        }
        return data;
    }
    generateCards(data) {
        let cards = [];
        data.forEach(item => {
            const card1 = new Card(item.id, item.image);
            const card2 = new Card(item.id, item.image);
            cards.push(card1, card2);
        });
        return shuffleArray(cards);
    }
    attachEvents() {
        this.cards.forEach(card => {
            if (card.element) {
                card.element.onclick = () => this.handleCardClick(card);
            }
        });
    }
    handleCardClick(card) {
        if (this.isLocked || card.state !== CardState.HIDDEN)
            return;
        card.flip();
        this.ui.updateCardVisual(card);
        if (!this.firstCard) {
            this.firstCard = card;
            return;
        }
        this.checkForMatch(this.firstCard, card);
    }
    checkForMatch(card1, card2) {
        if (card1.id === card2.id) {
            this.disableCards(card1, card2);
        }
        else {
            this.unflipCards(card1, card2);
        }
    }
    disableCards(card1, card2) {
        card1.match();
        card2.match();
        this.ui.updateCardVisual(card1);
        this.ui.updateCardVisual(card2);
        this.resetTurn();
        this.matchedPairs++;
        if (this.matchedPairs === this.totalPairs) {
            this.ui.showVictoryMessage();
        }
    }
    unflipCards(card1, card2) {
        this.isLocked = true;
        setTimeout(() => {
            card1.close();
            card2.close();
            this.ui.updateCardVisual(card1);
            this.ui.updateCardVisual(card2);
            this.resetTurn();
        }, 1000);
    }
    resetTurn() {
        this.firstCard = null;
        this.isLocked = false;
    }
}
//# sourceMappingURL=GameController.js.map