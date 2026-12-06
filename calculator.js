const btn = document.querySelectorAll(".btn");
const renderCalc = document.getElementById("render-calculation");
const result = document.getElementById("render-result");
const equalsBTN = document.getElementById("equals");
const bsBTN = document.getElementById("bsBTN");
const acBTN = document.getElementById("acBTN");

let calc = "";
let opeCounter = 0;
let arrCalc = [];

// Adding event listeners to each button
btn.forEach(button => {
  button.addEventListener("click", () => {
    if(/^[0-9]$/.test(button.dataset.id)) {
      calc += button.dataset.id;
      opeCounter = 0;
      renderCalc.textContent = calc;
    } else if(button.dataset.id == ".") {
        const temp = calc.split(/[+\-*/]/);
        temp.forEach(num => {
          if(Number(num) % 2 == 0)
            calc += button.dataset.id;
        })
        renderCalc.textContent = calc;
    } else if(opeCounter === 0 && calc !== "") {
        calc += button.dataset.id;
        opeCounter++;
        renderCalc.textContent = calc;
    }
  })
})

equalsBTN.addEventListener("click", () => {
  let currentNumber = "";
  for(let i = 0; i < calc.length; i++) {
    if(/^[0-9]$/.test(calc[i]) || calc[i] == ".") {
      currentNumber += calc[i];
    } else if(currentNumber == "") {
        return;
    } else {
        arrCalc.push(Number(currentNumber));
        arrCalc.push(calc[i]);
        currentNumber = "";
    }
  }
  if(currentNumber !== "") {
      arrCalc.push(Number(currentNumber));
    }
    calc = "";
  // Calculation
  console.log(arrCalc);
})

bsBTN.addEventListener("click", () => {
  calc = calc.slice(0, -1);
  opeCounter = 0;
  renderCalc.textContent = calc;
})

acBTN.addEventListener("click", () => {
  calc = "";
  result.textContent = "";
  opeCounter = 0;
  renderCalc.textContent = calc;
})