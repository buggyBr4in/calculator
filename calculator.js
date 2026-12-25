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

// Evaluator of Calculation
let result = 0;

function calculationEval() {
  const evalCalc = [...calcArr];

  // PEMDAS: Multipication and Divison 
  let multiplicationOrDivisionFound = false;
  
  evalCalc.forEach(operator => {
    if(operator === "/" || operator === "*" || operator === "%") { multiplicationOrDivisionFound = true;
    }
  })
  
  if(multiplicationOrDivisionFound === true) {
    let result = 0;
    
    for(let i = 0; i < evalCalc.length; i++) {
      const multiDivIndex = evalCalc.findIndex(item => {
        return item === "/" || item === "*" || item === "%";
      })
      
      if(evalCalc[multiDivIndex] === "/") {
        result = evalCalc[multiDivIndex - 1] / evalCalc[multiDivIndex + 1];
        evalCalc.splice(multiDivIndex - 1, 3, result);
        i--;
      } else if(evalCalc[multiDivIndex] === "*") {
        result = evalCalc[multiDivIndex - 1] * evalCalc[multiDivIndex + 1];
        evalCalc.splice(multiDivIndex - 1, 3, result);
        i--;
      } else if(evalCalc[multiDivIndex] === "%") {
        result = evalCalc[multiDivIndex - 1] % evalCalc[multiDivIndex + 1];
        evalCalc.splice(multiDivIndex - 1, 3, result);
        i--;
      }
    }
  }
  
  if(evalCalc.length === 1) {
    return evalCalc[0];
  }

  // PEMDAS: Addition and Subtraction 
  let result = 0;
  for(let i = 0; i < evalCalc.length; i++) {
    if(evalCalc[i] === "+") {
      result = evalCalc[i - 1] + evalCalc[i + 1];
      evalCalc.splice(i - 1, 3, result);
      i--;
    } else if(evalCalc[i] === "-") {
        result = evalCalc[i - 1] - evalCalc[i + 1];
        evalCalc.splice(i - 1, 3, result);
        i--;
      }
    }
  return evalCalc[0];
}

// Adding event listeners to the buttons
btn.forEach(button => {
  button.addEventListener("click", () => {
    // Adding numbers to the calculation
    const value = button.dataset.id;
    if(/^[0-9]$/.test(value)) {
      nums += value;
      renderingCalc += value;
      hasOperator = false;
      isNegative = false;
    } else if(value === ".") {
      // Decimal points rules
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
      // Subtraction and Negative Numbers rules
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
      // Other Operator Rules
        if(hasOperator !== true && nums !== "") {
          calcArr.push(Number(nums));
          calcArr.push(value);
          renderingCalc += value;
          nums = "";
          hasOperator = true;
          isNegative = false;
        } else if (hasOperator !== true && nums === "") {
            if(calcArr[calcArr.length - 1] === "number") {
              calcArr.push(value);
              renderingCalc += value;
              hasOperator = true;
              isNegative = false;
            }
        }
    }
    
    renderCalc.textContent = renderingCalc;

    // Auto calculation 
    if(typeof(calcArr[calcArr.length - 1]) === "string" && nums !== "") {
      calcArr.push(Number(nums));
      nums = "";
      hasOperator = false;
      isNegative = true;
      
      resultCalc.textContent = calculationEval();
    } else if(typeof(calcArr[calcArr.length - 1]) === "number" && nums !== "") {
      let extendedLastNum = `${calcArr[calcArr.length - 1].toString()}` + nums;
      
      calcArr[calcArr.length - 1] = Number(extendedLastNum);
      nums = "";
      hasOperator = false;
      isNegative = true;
      
      resultCalc.textContent = calculationEval();
    }
    
    console.log(nums);
    console.log(calcArr);
  })
})

// Calculation removal and Finalizing Result
equals.addEventListener("click", () => {
  if(typeof(calcArr[calcArr.length - 1]) === "string" && nums !== "") {
    calcArr.push(Number(nums));
    nums = "";
    resultCalc.textContent = calculationEval();
    nums = `${calcArr[0]}`;
    calcArr.splice(0, 1);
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

// Directory
// cd ~/storage/shared/Programs/Calculator