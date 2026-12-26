
const btn = document.querySelectorAll(".btn");
const renderCalc = document.getElementById("render-calculation");
const resultCalc = document.getElementById("render-result");
const equalsBTN = document.getElementById("equals");
const acBTN = document.getElementById("acBTN");
const delBTN = document.getElementById("bsBTN");

let calcArr = [];
let nums = "";
let renderingCalc = "";

let justCalculated = false;

const operators = ["-", "/", "+", "*", "%"];

// Check if a value is an operator
function isOperator(value) {
  return operators.includes(value);
}

// Check if the current number is valid
function hasValidNumber() {
  return nums !== "" &&
         nums !== "-" &&
         !Number.isNaN(Number(nums));
}

// Calculation Evaluator
function calculationEval(calcArr) {
  const evalCalc = [...calcArr];

  // PEMDAS: Multiplication, Division, Modulo
  while (evalCalc.some(item => ["*", "/", "%"].includes(item))) {
    const multiDivIndex = evalCalc.findIndex(item =>
      ["*", "/", "%"].includes(item)
    );

    const operator = evalCalc[multiDivIndex];
    const left = evalCalc[multiDivIndex - 1];
    const right = evalCalc[multiDivIndex + 1];

    if (typeof left !== "number" || typeof right !== "number") {
      return NaN;
    }

    let result = 0;

    if (operator === "*") {
      result = left * right;
    } else if (operator === "/") {
      result = left / right;
    } else if (operator === "%") {
      result = left % right;
    }

    evalCalc.splice(multiDivIndex - 1, 3, result);
  }

  // PEMDAS: Addition and Subtraction
  while (evalCalc.length > 1) {
    const operator = evalCalc[1];
    const left = evalCalc[0];
    const right = evalCalc[2];

    if (
      typeof left !== "number" ||
      typeof right !== "number" ||
      (operator !== "+" && operator !== "-")
    ) {
      return NaN;
    }

    let result = 0;

    if (operator === "+") {
      result = left + right;
    } else if (operator === "-") {
      result = left - right;
    }

    evalCalc.splice(0, 3, result);
  }

  return evalCalc[0];
}

// Automatic Calculation Preview
function updatePreview() {
  if (hasValidNumber() && isOperator(calcArr[calcArr.length - 1])) {
    const previewCalc = [...calcArr, Number(nums)];

    resultCalc.textContent = calculationEval(previewCalc);
  }
}

// Calculator Button Events
btn.forEach(button => {
  button.addEventListener("click", () => {
    const value = button.dataset.id;
    
    // Number Input
    if (/^[0-9]$/.test(value)) {
      if (justCalculated) {
        calcArr = [calculationEval(calcArr)];
        nums = "";
        renderingCalc = "";
        justCalculated = false;
      }

      nums += value;
      renderingCalc += value;

    // Decimal Input
    } else if (value === ".") {
      if(justCalculated) {
        calcArr = [calculationEval(calcArr)];
        nums = "";
        renderingCalc = "";
        justCalculated = false;
      }

      if (!nums.includes(".")) {
        if (nums === "" || nums === "-") {
          nums += "0";
          renderingCalc += "0";
        }

        nums += ".";
        renderingCalc += ".";
      }

    // Subtraction and Negative Numbers
    } else if (value === "-") {
      if (hasValidNumber()) {
        calcArr.push(Number(nums));
        calcArr.push(value);
        
        nums = "";
        renderingCalc += value;
        justCalculated = false;
        
      } else if (nums === "" && (
        calcArr.length === 0 ||
        (isOperator(calcArr[calcArr.length - 1] && calcArr[calcArr.length - 1] !== "-"))
      )) {
        nums = "-";
        renderingCalc += value;
      }

    // Other Operators
    } else if (isOperator(value)) {
      if (hasValidNumber()) {
        calcArr.push(Number(nums));
        calcArr.push(value);

        nums = "";
        renderingCalc += value;

      } else if (
        nums === "" &&
        calcArr.length > 0 &&
        isOperator(calcArr[calcArr.length - 1])
      ) {
        // Replace the previous operator
        calcArr[calcArr.length - 1] = value;
        renderingCalc = renderingCalc.slice(0, -1) + value;
      }
      justCalculated = false;
    }

    renderCalc.textContent = renderingCalc;

    updatePreview();
  });
});

// Finalizing Calculation
equalsBTN.addEventListener("click", () => {
  if (hasValidNumber() && isOperator(calcArr[calcArr.length - 1])) {
    const finalCalc = [...calcArr, Number(nums)];
    const finalResult = calculationEval(finalCalc);

    resultCalc.textContent = finalResult;

    nums = String(finalResult);
    calcArr = [];
    renderingCalc = nums;

    renderCalc.textContent = renderingCalc;

    justCalculated = true;
  }
});

delBTN.addEventListener("click", () => {
  console.log(calcArr);
})

// Clear Calculator
acBTN.addEventListener("click", () => {
  calcArr = [];
  nums = "";
  renderingCalc = "";

  justCalculated = false;

  renderCalc.textContent = "";
  resultCalc.textContent = "";
});

// Directory
// cd ~/storage/shared/Programs/Calculator