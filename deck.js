import { isEmpty } from "./array-utils.js";
import { setVisibility } from "./dom-utils.js";

const CARD_NUMBER_RANGE = 3;
const CARD_NUMBER_MIN = 10;

export class Deck {
    /**
     * @type {number[]}
     */
    #deck = [];

    /**
     * @type {HTMLElement}
     */
    #element;


    /**
     * 
     * @param {HTMLElement} element 
     */
    constructor(element) {
        this.#element = element;
    }

    static newNumber() {
        return Math.floor(Math.random() * CARD_NUMBER_RANGE) + CARD_NUMBER_MIN;
    }

    syncDeck() {
        // 次のカードがなければ非表示、あれば表示
        if (setVisibility(this.#element, !isEmpty(this.#deck))) {

            // 先頭のカードを表示
            this.#element.textContent = this.#deck[0];
            // 余計な空白が入る場合があるが、原因が不明
        }
    }

    add(num) {
        this.#deck.push(num);
        this.syncDeck();
    }
    draw() {
        if (isEmpty(this.#deck)) {
            return Deck.newNumber();
        }

        // 引かれたカード
        const drawn = this.#deck.shift();

        this.syncDeck();

        return drawn;
    }
}