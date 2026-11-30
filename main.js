const playerCards = document.getElementById("player-cards");

for(let i = 0; i < playerCards.childElementCount; ++i) {
    playerCards.children[i].textContent = 10;
}
