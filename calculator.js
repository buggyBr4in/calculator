const btn = document.querySelectorAll(".btn");
const renderCalc = document.getElementById("render-calculation");
const result = document.getElementById("render-result");
const equalsBTN = document.getElementById("equals");
const bsBTN = document.getElementById("bsBTN");
const acBTN = document.getElementById("acBTN");

let calcArr = [];
let nums = "";
let opeCounter = 1;
let negCounter = 0;
let renderingCalc = "";
// Operators List
const operators = ["-", "/", "+", "*"];

btn.forEach(button => {
  button.addEventListener("click", () => {
    const value = button.dataset.id;
    if(/^[0-9]$/.test(value)) {
      nums += value;
      renderingCalc += value;
      opeCounter = 0;
      negCounter = 0
    } else if(value === ".") {
        if(!nums.includes(".")) {
          if(nums === "") {
            nums += 0;
            renderingCalc += 0;
          }
          nums += value;
          renderingCalc += value;
          opeCounter = 0;
          negCounter = 0;
        }
    } else if(value === "-") {
        if(nums !== "" && /\d/.test(nums)) {
          calcArr.push(Number(nums));
          calcArr.push(value);
          nums = "";
          renderingCalc += value;
          opeCounter = 1;
          negCounter = 0;
        } else {
            const lastItem = calcArr[calcArr.length - 1];
            if(calcArr.length === 0 && negCounter === 0 || operators.includes(lastItem) && negCounter === 0) {
              nums += value;
              opeCounter = 0;
              negCounter = 1;
              if(lastItem === "-")
                return;
              else {
                renderingCalc += value;
              }
            }
        }
    } else {
        if(opeCounter < 1) {
          calcArr.push(Number(nums));
          calcArr.push(value);
          renderingCalc += value;
          nums = "";
          opeCounter = 1;
          negCounter = 0;
        }
    }
    
    console.log(negCounter);
    console.log(nums);
    console.log(calcArr);
    renderCalc.textContent = renderingCalc;
  })
})