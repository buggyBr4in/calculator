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

btn.forEach(button => {
  button.addEventListener("click", () => {
    const value = button.dataset.id;
    if(/^[0-9]$/.test(value)) {
      nums += value;
      opeCounter = 0;
      negCounter = 1;
    } else if(value === ".") {
        if(!nums.includes(".")) {
          if(nums === "")
            nums += 0;
          nums += value;
          opeCounter = 0;
          negCounter = 1;
        }
    } else if(value === "-") {
        if(!nums.includes("-") && negCounter === 0) {
          nums += value;
          negCounter = 1;
        } else if(negCounter === 1) {
          calcArr.push(Number(nums));
          calcArr.push(value);
          nums = "";
          opeCounter = 1;
          negCounter = 0;
        }
    } else {
        if(opeCounter < 1) {
          calcArr.push(Number(nums));
          calcArr.push(value);
          nums = "";
          opeCounter = 1;
          negCounter = 0;
        }
    }
  })
})