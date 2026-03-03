// src/controllers/GameController.ts

import { Card, CardState, IPokemonData } from "../models/Card";
import { GameUI } from "../views/GameUI";
import { GameUtils } from "../utils"; // Sử dụng Namespace
import { Autobind } from "../decorators/autobind"; // Sử dụng Decorator

// [TIÊU CHÍ: Intersection Type]
type PlayerBasic = { name: string };
type PlayerStats = { score: number; playTime: number };
type PlayerProfile = PlayerBasic & PlayerStats; 

export class GameController {
    private cards: Card[] = [];
    private ui: GameUI;
    
    // Logic state
    private firstCard: Card | null = null;
    private isLocked: boolean = false; 
    private matchedPairs: number = 0;
    private readonly totalPairs: number;
    
    // Thông tin người chơi (dùng Intersection Type)
    private player: PlayerProfile | null = null;

    constructor(ui: GameUI, totalPairs: number = 10) {
        this.ui = ui;
        this.totalPairs = totalPairs;
    }

    public init(): void {
        this.ui.renderLoginForm(this.handleLogin);
        this.bindControlEvents();
    }

    private bindControlEvents(): void {
        const resetBtn = document.getElementById("btn-reset");
        const quitBtn = document.getElementById("btn-quit");

        if (resetBtn) resetBtn.addEventListener("click", this.handleResetGame);
        if (quitBtn) quitBtn.addEventListener("click", this.handleQuitGame);
    }

    // [TIÊU CHÍ: Decorator @Autobind]
    @Autobind
    private handleLogin(name: string): void {
        // Khởi tạo player
        this.player = {
            name: name,
            score: 0,
            playTime: 0
        };
        this.ui.showGameScreen(name);
        this.startGame();
    }

    @Autobind
    private handleResetGame(): void {
        this.startGame();
    }

    @Autobind
    private handleQuitGame(): void {
        this.ui.showLoginScreen();
        this.resetInternalState();
        this.player = null;
    }

    @Autobind
    private handleCardClick(card: Card): void { // flip
        if (this.isLocked || card.state !== CardState.HIDDEN) return;

        card.flip();
        this.ui.updateCardVisual(card);

        if (!this.firstCard) {
            this.firstCard = card;
        } else {
            this.checkForMatch(this.firstCard, card);
        }
    }

    public async startGame(): Promise<void> {
        this.resetInternalState();
        
        // Reset điểm khi bắt đầu ván mới
        if (this.player) {
            this.player.score = 0;
            this.ui.updateScore(0);
        }

        try {
            const pokemonData = await this.fetchPokemons(this.totalPairs);
            this.cards = this.generateCards(pokemonData);
            this.ui.renderBoard(this.cards);
            this.previewCards();
        } catch (error) {
            console.error("Failed to start game:", error);
            alert("Có lỗi khi tải dữ liệu game! Vui lòng thử lại.");
        }
    }

    private resetInternalState(): void {
        this.cards = [];
        this.firstCard = null;
        this.isLocked = false;
        this.matchedPairs = 0;
        this.ui.clearBoard();
    }

    private previewCards(): void { // 3s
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
        }, 3000);
    }

    private attachEvents(): void {
        this.cards.forEach(card => {
            if (card.element) {
                card.element.onclick = () => this.handleCardClick(card);
            }
        });
    }

    private checkForMatch(card1: Card, card2: Card): void {
        if (card1.id === card2.id) {
            this.disableCards(card1, card2);
        } else {
            this.unflipCards(card1, card2);
        }
    }

    private disableCards(card1: Card, card2: Card): void {
        card1.match();
        card2.match();
        this.ui.updateCardVisual(card1);
        this.ui.updateCardVisual(card2);
        
        this.firstCard = null;
        this.matchedPairs++;
        
        // Cộng điểm
        if (this.player) {
            this.player.score += 100;
            this.ui.updateScore(this.player.score);
        }

        // Kiểm tra chiến thắng
        if (this.matchedPairs === this.totalPairs) {
            const playerName = this.player ? this.player.name : "Bạn";
            
            // Gọi View hiển thị chiến thắng + Truyền callback Reset
            this.ui.showVictoryMessage(playerName, () => {
                this.startGame();
            });
        }
    }

    private unflipCards(card1: Card, card2: Card): void {
        this.isLocked = true;
        setTimeout(() => {
            card1.close();
            card2.close();
            this.ui.updateCardVisual(card1);
            this.ui.updateCardVisual(card2);
            this.firstCard = null;
            this.isLocked = false;
        }, 1000);
    }

    private async fetchPokemons(amount: number): Promise<IPokemonData[]> { // su dung inter //reset
        const data: IPokemonData[] = [];
        for (let i = 0; i < amount; i++) {
            const randomId = Math.floor(Math.random() * 100) + 1; // tao id ngau nhien 
            try {
                const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${randomId}`); // truyen id ngau nhien 
                const json = await res.json();
                data.push({
                    id: i,
                    name: json.name,
                    image: json.sprites.front_default,
                    type: json.types[0].type.name
                });
            } catch (e) {
                console.error(e);
            }
        }
        return data;
    }

    private generateCards(data: IPokemonData[]): Card[] {
        let cards: Card[] = [];
        data.forEach(item => {
            cards.push(new Card(item.id, item.image));
            cards.push(new Card(item.id, item.image));
        });
        // [TIÊU CHÍ: Namespace]
        return GameUtils.shuffleArray(cards);
    }
}