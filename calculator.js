const btn = document.querySelectorAll(".btn");
const renderCalc = document.getElementById("render-calculation");
const resultCalc = document.getElementById("render-result");
const equalsBTN = document.getElementById("equals");
const bsBTN = document.getElementById("bsBTN");
const acBTN = document.getElementById("acBTN");

let calcArr = [];
let nums = "";
let renderingCalc = "";

let opeCounter = 1;
let negCounter = 0;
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

