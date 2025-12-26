let secretNumber = Math.trunc(Math.random() * 20 + 1);
//let secretNumber = 16;
let score = 20;
let highscore = 0;

function displayMsg(str) {
  document.querySelector(`.message`).textContent = str;
}
document.querySelector(`.check`).addEventListener("click", function () {
  const input = document.querySelector(`.guess`);
  const inputValue = +input.value;

  if (!inputValue) {
    document.querySelector(`.message`).textContent = ` No number`;
  } else if (inputValue === secretNumber) {
    displayMsg ("🎉 Correct number!!!")
   // document.querySelector(`.message`).textContent = `Correct number!!!`;

    document.querySelector(`.number`).textContent = `secretNumber`;
    document.body.style.background = "green";

    input.disabled = true;
    document.querySelector(`.check`).disabled = true;

    if (score > highscore) {
      highscore = score;
      document.querySelector(`.highcore`).textContent = highScore;
    }
  } else if (inputValue === !secretNumber) {
    if (score > 1) {
      if (inputValue > secretNumber) {
        displayMsg(`Too High`);
      } else {
        displayMsg(`Too Low!`);
      }
      score -= 1;
      document.querySelector(`.score`).textContent = score;
    } else {
      displayMsg(`Game over!!!`);
      input.disabled = true;
      document.querySelector(`.check`).disabled = true;
      document.querySelector(`.score`).textContent = 0;
      document.body.style.backgroundColor = `red`;
      document.querySelector(`.number`).textContent = secretNumber;
    }
  }
  //input.value = " ";
});
document.querySelector(".restart").addEventListener("click", () => {
  secretNumber = Math.trunc(Math.random() * 20 + 1);
  score = 20;
  displayMsg("Start guessing...");
  document.querySelector(".score").textContent = score;
  document.querySelector(".number").textContent = "?";
  document.querySelector(".guess").value = "";
  document.querySelector(".guess").disabled = false;
  document.querySelector(".check").disabled = false;
  document.querySelector("body").style.backgroundColor = "#9775fa";
});
