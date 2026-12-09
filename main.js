import { initCards } from "./cards.js";
import { Deck } from "./deck.js";

const message = document.getElementById("message");
const playerDeck = new Deck(document.getElementById("player-deck"));
const cpuDeck = new Deck(document.getElementById("cpu-deck"));


initCards(playerDeck, cpuDeck);

message.textContent = "Select cards to hold."
