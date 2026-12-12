const btn = document.querySelectorAll(".btn");
const renderCalc = document.getElementById("render-calculation");
const resultCalc = document.getElementById("render-result");
const equalsBTN = document.getElementById("equals");
const bsBTN = document.getElementById("bsBTN");
const acBTN = document.getElementById("acBTN");

let calcArr = [];
let nums = "";
let renderingCalc = "";

let hasOperator = true;
let isNegative = false;
const operators = ["-", "/", "+", "*"];

btn.forEach(button => {
  button.addEventListener("click", () => {
    const value = button.dataset.id;
    if(/^[0-9]$/.test(value)) {
      nums += value;
      renderingCalc += value;
      hasOperator = false;
      isNegative = false;
    } else if(value === ".") {
        if(!nums.includes(".")) {
          if(nums === "") {
            nums += 0;
            renderingCalc += 0;
          }
          nums += value;
          renderingCalc += value;
          hasOperator = false;
          isNegative = false;
        }
    } else if(value === "-") {
        if(nums !== "" && /\d/.test(nums)) {
          calcArr.push(Number(nums));
          calcArr.push(value);
          nums = "";
          renderingCalc += value;
          hasOperator = true;
          isNegative = false;
        } else {
            const lastItem = calcArr[calcArr.length - 1];
            if(calcArr.length === 0 && isNegative === false || operators.includes(lastItem) && isNegative === false) {
              nums += value;
              hasOperator = false;
              isNegative = true;
              if(lastItem === "-")
                return;
              else {
                renderingCalc += value;
              }
            }
        }
    } else {
        if(hasOperator !== true) {
          calcArr.push(Number(nums));
          calcArr.push(value);
          renderingCalc += value;
          nums = "";
          hasOperator = true;
          isNegative = false;
        }
    }
    
    renderCalc.textContent = renderingCalc;
  })
})

let result = 0;

function calculationEval() {
  let multiplicationOrDivisionFound = false;
  calcArr.forEach(operator => {
    if(operator === "/" || operator === "*" || operator === "%") { multiplicationOrDivisionFound = true;
    }
  })
  
  if(multiplicationOrDivisionFound === true) {
    let result = 0;
    
    for(let i = 0; i < calcArr.length; i++) {
      const multiDivIndex = calcArr.findIndex(item => {
        return item === "/" || item === "*" || item === "%";
      })
      
      if(calcArr[multiDivIndex] === "/") {
        result = calcArr[multiDivIndex - 1] / calcArr[multiDivIndex + 1];
        calcArr.splice(multiDivIndex - 1, 3, result);
        i--;
      } else if(calcArr[multiDivIndex] === "*") {
        result = calcArr[multiDivIndex - 1] * calcArr[multiDivIndex + 1];
        calcArr.splice(multiDivIndex - 1, 3, result);
        i--;
      } else if(calcArr[multiDivIndex] === "%") {
        result = calcArr[multiDivIndex - 1] % calcArr[multiDivIndex + 1];
        calcArr.splice(multiDivIndex - 1, 3, result);
        i--;
      }
    }
  }
  console.log(calcArr);
  if(calcArr.length === 1) {
    return calcArr[0];
  }
    
  let result = 0;
  for(let i = 0; i < calcArr.length; i++) {
    if(calcArr[i] === "+") {
      result = calcArr[i - 1] + calcArr[i + 1];
      calcArr.splice(i - 1, 3, result);
      i--;
    } else if(calcArr[i] === "-") {
        result = calcArr[i - 1] - calcArr[i + 1];
        calcArr.splice(i - 1, 3, result);
        i--;
      }
    }
  return calcArr[0];
}


equals.addEventListener("click", () => {
  if(typeof(calcArr[calcArr.length - 1]) === "string" && nums !== "") {
    calcArr.push(Number(nums));
    resultCalc.textContent = calculationEval();
  }
})

acBTN.addEventListener("click", () => {
  // Reset to initial values
  calcArr = [];
  nums = "";
  renderingCalc = "";
  
  // Reset checkers
  hasOperator = true;
  isNegative = false;
  
  renderCalc.textContent = renderingCalc;
  resultCalc.textContent = "";
})