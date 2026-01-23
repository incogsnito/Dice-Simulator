const dice = document.getElementById("dice");

const roll = document.getElementById("roll");

roll.addEventListener("click", () => {
  dice.classList.add("click");

  setTimeout(() => {
    dice.classList.remove("click");
  }, 300);
});
