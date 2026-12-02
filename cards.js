import { setVisibility } from "./dom-utils.js";

const CARD_CLASS = "card";
const HOLD_CLASS = "hold";
const GIVE_CLASS = "give";

/**
 * @type {Card[]}
 */
const playerCards = [];

export class Card {
    /**
     * @type {HTMLElement}
     */
    #cardElement;

    /**
     * @type {HTMLSpanElement}
     */
    #textSpan;
    /**
     * あげるようの一時的に表示されるカード
     * @type {Card}
     */
    #cardToGive;

    /**
     * 
     * @param {HTMLElement} cardElement 
     */
    constructor(cardElement) {
        this.#cardElement = cardElement;
        this.#textSpan = cardElement.getElementsByTagName("span")[0];

        const cardsToGive = cardElement.getElementsByClassName(CARD_CLASS);
        if (cardsToGive.length <= 0) {
            return;
        }
        this.#cardToGive = new Card(cardsToGive[0]);
    }

    /**
     * @param {number} num 
     */
    setNumber(num) {
        this.#textSpan.textContent = num;
        if (this.#cardToGive) {
            this.#cardToGive.setNumber(num);
        }
    }
    getNumber() {
        return Number.parseInt(this.#textSpan.textContent);
    }

    isHold() {
        return this.#cardElement.classList.contains(HOLD_CLASS);
    }

    giveToCPU() {
        setVisibility(this.#cardToGive.#cardElement, true);
        this.#cardToGive.#cardElement.classList.add(GIVE_CLASS);
    }

    draw() {

    }
}


export function initCards() {
    const playerCardElements = document.querySelectorAll("#player-cards > ." + CARD_CLASS);
    for(let i = 0; i < playerCardElements.length; ++i) {
        const playerCard = new Card(playerCardElements[i]);
        playerCard.setNumber(10 + i);
        playerCards.push(playerCard);

        // クリックでホールド切り替え
        playerCardElements[i].addEventListener("click", (ev => {
            ev.target.classList.toggle(HOLD_CLASS);
        }));
    }

    
}

export function drawCards() {
    for(let card of playerCards) {
        if (card.isHold()) {
            continue;
        }
        card.giveToCPU();
        return;
        card.draw();
    }

}