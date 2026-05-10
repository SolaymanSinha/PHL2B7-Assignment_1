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

// Problem 05
interface Book {
  title: string;
  author: string;
  publishedYear: number;
}

function toggleReadStatus(book: Book): Book & { isRead: boolean } {
  const addIsRead = {
    ...book,
    isRead: true,
  };

  return addIsRead;
}

const myBook = {
  title: "TypeScript Guide",
  author: "Jane Doe",
  publishedYear: 2024,
};
console.log(toggleReadStatus(myBook));
