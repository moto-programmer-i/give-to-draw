const HOLD_CLASS = "hold";
const playerCards = document.getElementById("player-cards");

export function initCards() {
    for(let i = 0; i < playerCards.childElementCount; ++i) {
        const card = playerCards.children[i];
        card.textContent = 10 + i;

        // クリックでホールド切り替え
        card.addEventListener("click", (ev => {
            ev.target.classList.toggle(HOLD_CLASS);
        }))
    }
}