export var CardState;
(function (CardState) {
    CardState["HIDDEN"] = "HIDDEN";
    CardState["FLIPPED"] = "FLIPPED";
    CardState["MATCHED"] = "MATCHED";
})(CardState || (CardState = {}));
export class Card {
    constructor(id, image) {
        this._id = id;
        this._image = image;
        this._state = CardState.HIDDEN;
        this._element = null;
    }
    get id() { return this._id; }
    get image() { return this._image; }
    get state() { return this._state; }
    set element(el) { this._element = el; }
    get element() { return this._element; }
    flip() {
        if (this._state === CardState.HIDDEN) {
            this._state = CardState.FLIPPED;
        }
    }
    close() {
        if (this._state === CardState.FLIPPED) {
            this._state = CardState.HIDDEN;
        }
    }
    match() {
        this._state = CardState.MATCHED;
    }
}
//# sourceMappingURL=Card.js.map