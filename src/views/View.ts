// src/views/View.ts
// [TIÊU CHÍ: Abstract Class & Inheritance]

export abstract class View {
    protected container: HTMLElement;

    constructor(containerId: string) {
        const element = document.getElementById(containerId);
        if (!element) {
            throw new Error(`Không tìm thấy phần tử DOM có id: ${containerId}`);
        }
        this.container = element;
    }

    // Phương thức chung để ẩn view
    public hide(): void {
        this.container.style.display = "none";
    }

    // Phương thức chung để hiện view
    public show(displayType: string = "block"): void {
        this.container.style.display = displayType;
    }
}