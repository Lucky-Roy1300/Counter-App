
const countEl = document.getElementById("count");
const addBtn = document.querySelector(".add");
const minusBtn = document.querySelector(".minus");
const resetBtn = document.querySelector(".reset");


let count = 0;

function updateDisplay() {
  countEl.textContent = count;
}


addBtn.addEventListener("click", () => {
  count++;
  updateDisplay();
});


minusBtn.addEventListener("click", () => {
  count--;
  updateDisplay();
});


resetBtn.addEventListener("click", () => {
  count = 0;
  updateDisplay();
});
