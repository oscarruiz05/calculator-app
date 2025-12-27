import { useEffect, useRef, useState } from "react";

enum Operator {
  add = "+",
  subtract = "-",
  multiply = "x",
  divide = "÷",
}

export const useCalculator = () => {
  // Aquí iría la lógica del hook useCalculator
  const [formula, setFormula] = useState<string>("0");
  const [number, setNumber] = useState<string>("0");
  const [previousNumber, setPreviousNumber] = useState<string>("0");

  const lastOperation = useRef<Operator>(null);

  useEffect(() => {
    if (lastOperation.current) {
      const firstFormulaPart = formula.split(" ").at(0);
      setFormula(`${firstFormulaPart} ${lastOperation.current} ${number}`);
    } else {
      setFormula(number);
    }
  }, [number]);

  useEffect(() => {
    const subResult = calculateSubResult();
    setPreviousNumber(`${subResult}`);
  }, [formula]);

  const clean = () => {
    setNumber("0");
    setPreviousNumber("0");
    setFormula("0");
    lastOperation.current = null;
  };

  const toggleSign = () => {
    if (number.includes("-")) {
      return setNumber(number.replace("-", ""));
    }
    setNumber("-" + number);
  };

  const deleteLatestEntry = () => {
    if (number.length === 1 || (number.length === 2 && number.includes("-"))) {
      return setNumber("0");
    }
    setNumber(number.slice(0, -1));
  };

  const setLastNumber = () => {
    calculateResult();
    if (number.endsWith(".")) {
      return setPreviousNumber(number.slice(0, -1));
    }
    setPreviousNumber(number);
    setNumber("0");
  };

  const divideOperation = () => {
    setLastNumber();
    lastOperation.current = Operator.divide;
  };

  const multiplyOperation = () => {
    setLastNumber();
    lastOperation.current = Operator.multiply;
  };

  const subtractOperation = () => {
    setLastNumber();
    lastOperation.current = Operator.subtract;
  };

  const addOperation = () => {
    setLastNumber();
    lastOperation.current = Operator.add;
  };

  const calculateSubResult = () => {
    const [firstNumber, operator, secondNumber] = formula.split(" ");
    const num1 = parseFloat(firstNumber);
    const num2 = parseFloat(secondNumber);

    if (isNaN(num2)) return num1;

    switch (operator) {
      case Operator.add:
        return num1 + num2;
      case Operator.subtract:
        return num1 - num2;
      case Operator.multiply:
        return num1 * num2;
      case Operator.divide:
        return num1 / num2;
      default:
        throw new Error(`Operation ${operator} not implemented`);
    }
  };

  const calculateResult = () => {
    const result = calculateSubResult();
    setNumber(`${result}`);
    lastOperation.current = null;
    setPreviousNumber("0");
  };

  const buildNumber = (input: string) => {
    // verificar si ya existe un punto decimal
    if (input === "." && number.includes(".")) return;

    if (number.startsWith("0") || number.startsWith("-0")) {
      // punto decimal
      if (input === ".") {
        return setNumber(number + input);
      }
      // evaluar si es otro cero y no hay punto decimal
      if (input === "0" && number.includes(".")) {
        return setNumber(number + input);
      }
      // evaluar si es diferente de cero y no hay punto decimal
      if (input !== "0" && !number.includes(".")) {
        return setNumber(input);
      }
      // evitar 0000.00
      if (input === "0" && !number.includes(".")) {
        return;
      }
    }

    setNumber(number + input);
  };

  return {
    formula,
    number,
    previousNumber,
    buildNumber,
    clean,
    toggleSign,
    deleteLatestEntry,
    divideOperation,
    multiplyOperation,
    subtractOperation,
    addOperation,
    calculateSubResult,
    calculateResult,
  };
};
