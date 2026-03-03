// Định nghĩa trạng thái của một lá bài bằng Enum để tránh "magic string"
export enum CardState {
    HIDDEN = "HIDDEN",
    FLIPPED = "FLIPPED",
    MATCHED = "MATCHED"
}

// Interface định nghĩa dữ liệu thô của Pokemon (từ API)
export interface IPokemonData {
    id: number;
    name: string;
    image: string;
    type: string;
}

// Class Card: Quản lý logic của TỪNG lá bài
// Sử dụng 'private' để bảo vệ dữ liệu (Encapsulation)
export class Card {
    private readonly _id: number;
    private readonly _image: string;
    private _state: CardState;
    private _element: HTMLElement | null; // Tham chiếu đến DOM element

    constructor(id: number, image: string) {
        this._id = id;
        this._image = image;
        this._state = CardState.HIDDEN;
        this._element = null;
    }

    // Getters: Chỉ cho phép đọc, không cho phép sửa ID/Image từ bên ngoài
    get id(): number { return this._id; }
    get image(): string { return this._image; }
    get state(): CardState { return this._state; }
    
    set element(el: HTMLElement) { this._element = el; }
    get element(): HTMLElement | null { return this._element; }

    // Logic lật bài
    public flip(): void {
        if (this._state === CardState.HIDDEN) {
            this._state = CardState.FLIPPED;
        }
    }

    // Logic úp bài
    public close(): void {
        if (this._state === CardState.FLIPPED) {
            this._state = CardState.HIDDEN;
        }
    }

    // Logic khi đã khớp
    public match(): void {
        this._state = CardState.MATCHED;
    }
}