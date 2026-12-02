import { drawCards, initCards } from "./cards.js";

const message = document.getElementById("message");


initCards();

message.textContent = "Select cards to hold."

drawCards();
