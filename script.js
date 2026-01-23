const dice = document.getElementById("dice");

const roll = document.getElementById("roll");

const diceImages = [
  "images/Dice-2.png",
  "images/Dice-3.png",
  "images/Dice-4.png",
  "images/Dice-5.png",
  "images/Dice-6.png",
];

roll.addEventListener("click", () => {
  let items = diceImages[Math.floor(Math.random() * diceImages.length)];

  dice.classList.add("click");

  dice.src = items;

  setTimeout(() => {
    dice.classList.remove("click");
  }, 300);
});
