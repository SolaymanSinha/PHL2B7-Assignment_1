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

// Problem 04
function getProperty<T extends object, K extends keyof T>(obj: T, key: K) {
  if (key in obj) {
    return obj[key];
  }
}
const user = { id: 1, name: "John Doe", age: 21 };
console.log(getProperty(user, "name"));
