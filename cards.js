import { setVisibility } from "./dom-utils.js";

const CARD_POSITION_CLASS = "card-position";
const CARD_CLASS = "card";
const HOLD_CLASS = "hold";
const GIVE_CLASS = "give";
const DRAW_CLASS = "draw";

const CARD_INDEX = 0;
const TO_GIVE_INDEX = 1;

const CARD_NUMBER_RANGE = 3;
const CARD_NUMBER_MIN = 10;

/**
 * @type {CardPosition[]}
 */
const playerCardPositions = [];

const drawButton = document.getElementById("draw");

export class Card {
    /**
     * @type {HTMLElement}
     */
    #card;

    /**
     * @type {HTMLSpanElement}
     */
    #textSpan;

    /**
     * 
     * @param {HTMLElement} card
     */
    constructor(card) {
        this.#card = card;
        this.#textSpan = card.getElementsByTagName("span")[0];
    }

    /**
     * @param {number} num 
     */
    setNumber(num) {
        this.#textSpan.textContent = num;
    }
    getNumber() {
        return Number.parseInt(this.#textSpan.textContent);
    }

    isHold() {
        return this.#card.classList.contains(HOLD_CLASS);
    }

    give() {
        this.#card.classList.add(GIVE_CLASS);
    }

    draw() {
        this.setNumber(Math.floor(Math.random() * CARD_NUMBER_RANGE) + CARD_NUMBER_MIN);
        this.#card.classList.add(DRAW_CLASS);
    }
}

export class CardPosition {
    #card;
    #cardToGive;
    /**
     * 
     * @param {HTMLElement} position 
     */
    constructor(position) {
        const cards = position.getElementsByClassName(CARD_CLASS);
        this.#card = new Card(cards[CARD_INDEX]);
        // クリックでホールド切り替え
        cards[CARD_INDEX].addEventListener("click", (ev => {
            ev.target.classList.toggle(HOLD_CLASS);
        }));
        
        // アニメーション終了時にクラスを削除
        cards[CARD_INDEX].addEventListener("animationend", (ev => {
            ev.target.classList.remove(DRAW_CLASS);
        }));
        

        this.#cardToGive = new Card(cards[TO_GIVE_INDEX]);
        // アニメーション終了時にクラスを削除
        cards[TO_GIVE_INDEX].addEventListener("animationend", (ev => {
            ev.target.classList.remove(GIVE_CLASS);
        }));
    }

    setNumber(num) {
        this.#card.setNumber(num);
    }

    draw() {
        // あげる前に番号の同期
        this.#cardToGive.setNumber(this.#card.getNumber());
        this.#cardToGive.give();

        this.#card.draw();
    }

    isHold() {
        return this.#card.isHold();
    }

}


export function initCards() {
    const playerCardPositionElements = document.querySelectorAll("#player-cards > ." + CARD_POSITION_CLASS);
    for(let i = 0; i < playerCardPositionElements.length; ++i) {
        const playerCardPosition = new CardPosition(playerCardPositionElements[i]);
        playerCardPosition.setNumber(10 + i);
        playerCardPositions.push(playerCardPosition);
    }
}

export function drawCards() {
    for(let position of playerCardPositions) {
        if (position.isHold()) {
            continue;
        }
        position.draw();
    }

}

drawButton.addEventListener("click", ev => {
    drawCards();
});