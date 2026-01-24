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
  const index = Math.floor(Math.random() * diceImages.length); //grabs rand index position
  const image = diceImages[index];
  const rolledNumber = index + 1; //start index at one

  function diceRoll() {
    dice.classList.add("click");

    setTimeout(() => {
      dice.classList.remove("click");
      dice.src = image; //sets src to file at position
    }, 600);
  }

  function listHistory() {
    const list = document.createElement("li");

    list.textContent = `You rolled a ${rolledNumber}`;

    history.appendChild(list);
  }

  diceRoll();

  listHistory();
});
