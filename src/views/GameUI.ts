// src/views/GameUI.ts
// [UPDATED: Dùng SweetAlert2 thay cho alert]

import { Card, CardState } from "../models/Card";
import { View } from "./View";
import confetti from "canvas-confetti"; // Pháo hoa
import Swal from "sweetalert2"; // <-- MỚI: Thư viện thông báo đẹp

export class GameUI extends View {
    private loginContainer: HTMLElement;
    private gameContainer: HTMLElement;
    private playerNameDisplay: HTMLElement;
    private scoreDisplay: HTMLElement;

    constructor(containerId: string) {
        super(containerId);

        // 1. Màn hình Login
        this.loginContainer = document.createElement("div");
        this.loginContainer.id = "login-screen";
        
        // 2. Màn hình Game
        this.gameContainer = document.createElement("div");
        this.gameContainer.id = "game-screen";
        this.gameContainer.style.display = "none"; 

        // 3. Header game
        const header = document.createElement("div");
        header.className = "game-header";
        
        const infoGroup = document.createElement("div");
        
        this.playerNameDisplay = document.createElement("span");
        this.playerNameDisplay.style.fontWeight = "bold";
        this.playerNameDisplay.style.marginRight = "15px";

        this.scoreDisplay = document.createElement("span");
        this.scoreDisplay.style.color = "#e74c3c";
        this.scoreDisplay.style.fontWeight = "bold";
        this.scoreDisplay.innerText = "Điểm: 0";
        
        infoGroup.append(this.playerNameDisplay, this.scoreDisplay);

        const controls = document.createElement("div");
        
        const resetBtn = document.createElement("button");
        resetBtn.innerText = "Chơi lại";
        resetBtn.id = "btn-reset";
        resetBtn.className = "btn-secondary";
        resetBtn.style.marginRight = "10px";

        const quitBtn = document.createElement("button");
        quitBtn.innerText = "Thoát";
        quitBtn.id = "btn-quit";
        quitBtn.className = "btn-danger";

        controls.append(resetBtn, quitBtn);
        header.append(infoGroup, controls);

        // 4. Khu vực bàn cờ
        const board = document.createElement("div");
        board.id = "board";

        this.gameContainer.append(header, board);
        this.container.append(this.loginContainer, this.gameContainer);
    }

    public updateScore(score: number): void {
        this.scoreDisplay.innerText = `Điểm: ${score}`;
    }

    public renderLoginForm(onSubmit: (name: string) => void): void { // nhap ten
        this.loginContainer.innerHTML = `
            <div class="login-box">
                <h2>Pokemon Memory Game</h2>
                <div class="form-group">
                    <input type="text" id="username" placeholder="Nhập tên người chơi..." autocomplete="off" />
                    <p id="error-msg" style="color: red; font-size: 14px; margin-top: 5px; display: none;"></p>
                </div>
                <button id="btn-start" class="btn-primary">Bắt đầu game</button>
            </div>
        `;

        const btnStart = this.loginContainer.querySelector("#btn-start") as HTMLButtonElement;
        const input = this.loginContainer.querySelector("#username") as HTMLInputElement;
        const errorMsg = this.loginContainer.querySelector("#error-msg") as HTMLElement;

        btnStart.onclick = () => {
            const name = input.value.trim();
            const specialChars = /[^a-zA-Z0-9 ]/g;
            
            if (!name) {
                errorMsg.innerText = "Lỗi: Tên không được để trống!";
                errorMsg.style.display = "block";
            } else if (specialChars.test(name)) {
                errorMsg.innerText = "Lỗi: Tên không được chứa ký tự đặc biệt!";
                errorMsg.style.display = "block";
            } else {
                onSubmit(name);
            }
        };
    }

    public showGameScreen(playerName: string): void {
        this.loginContainer.style.display = "none";
        this.gameContainer.style.display = "block";
        this.playerNameDisplay.innerText = `Người chơi: ${playerName}`;
    }

    public showLoginScreen(): void {
        this.gameContainer.style.display = "none";
        this.loginContainer.style.display = "flex"; 
        const input = this.loginContainer.querySelector("#username") as HTMLInputElement;
        if(input) input.value = "";
    }

    public get boardElement(): HTMLElement {
        return this.gameContainer.querySelector("#board") as HTMLElement;
    }

    public clearBoard(): void {
        this.boardElement.innerHTML = "";
    }

    public renderBoard(cards: Card[]): void {
        this.clearBoard();
        const fragment = document.createDocumentFragment();

        cards.forEach(card => {
            const cardElement = document.createElement("div");
            cardElement.className = "card";
            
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

        this.boardElement.appendChild(fragment);
    }

    public updateCardVisual(card: Card): void {
        if (!card.element) return;
        card.element.classList.remove("flipped", "matched");
        if (card.state === CardState.FLIPPED) {
            card.element.classList.add("flipped");
        } else if (card.state === CardState.MATCHED) {
            card.element.classList.add("flipped", "matched");
        }
    }

    // --- HIỆU ỨNG CHIẾN THẮNG & SWEETALERT2 ---
    public showVictoryMessage(playerName: string, onReset: () => void): void {
        // 1. Bắn pháo hoa
        const duration = 3 * 1000;
        const animationEnd = Date.now() + duration;
        const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

        const randomInRange = (min: number, max: number) => {
            return Math.random() * (max - min) + min;
        }

        const interval: any = setInterval(function() {
            const timeLeft = animationEnd - Date.now();
            if (timeLeft <= 0) return clearInterval(interval);

            const particleCount = 50 * (timeLeft / duration);
            
            confetti(Object.assign({}, defaults, { 
                particleCount, 
                origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } 
            }));
            confetti(Object.assign({}, defaults, { 
                particleCount, 
                origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } 
            }));
        }, 250);

        // 2. Hiện thông báo đẹp bằng SweetAlert2
        setTimeout(() => {
            Swal.fire({
                title: '🎉 CHIẾN THẮNG! 🎉',
                text: `Xuất sắc! ${playerName} đã hoàn thành trò chơi!`,
                icon: 'success', // Icon dấu tích xanh
                confirmButtonText: 'Chơi lại ngay 🎮',
                confirmButtonColor: '#3498db',
                background: '#fff',
                backdrop: `
                    rgba(0,0,123,0.4)
                `,
                allowOutsideClick: false // Bắt buộc bấm nút mới tắt
            }).then((result) => {
                if (result.isConfirmed) {
                    onReset(); // Gọi hàm reset khi bấm nút
                }
            });
        }, 1000); // Đợi 1s cho pháo hoa nổ rồi mới hiện bảng
    }
}