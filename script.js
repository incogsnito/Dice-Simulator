const dice = document.getElementById("dice");

const roll = document.getElementById("roll");

const history = document.querySelector(".rollhistory");

const diceImages = [
  "images/Dice-1.png",
  "images/Dice-2.png",
  "images/Dice-3.png",
  "images/Dice-4.png",
  "images/Dice-5.png",
  "images/Dice-6.png",
];

roll.addEventListener("click", () => {
  function diceRoll() {
    dice.classList.add("click");
    let items = diceImages[Math.floor(Math.random() * diceImages.length)];

    setTimeout(() => {
      dice.classList.remove("click");
      dice.src = items;
    }, 600);
  }

  function listHistory() {
    const list = document.createElement("li");

    list.textContent = `You rolled a`;

    history.appendChild(list);
  }

  diceRoll();

  listHistory();
});
