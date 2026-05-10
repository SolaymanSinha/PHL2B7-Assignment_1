// Problem 01
function filterEvenNumbers(numbers: number[]) {
  return numbers.filter((val) => val % 2 === 0);
}

// Problem 02
function reverseString(value: string) {
  let reversedArray = [];
  for (let i = value.length - 1; i >= 0; i--) {
    reversedArray.push(value[i]);
  }

  return reversedArray.join("");
}

// Problem 03
type StringOrNumber = string | number;
function checkType(value: StringOrNumber) {
  if (typeof value === "string") return "String";
  else if (typeof value === "number") return "Number";
}

console.log(checkType(20));
