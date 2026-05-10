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

// Problem 06
class Person {
  constructor(
    public name: string,
    public age: number,
  ) {}
}

class Student extends Person {
  constructor(
    name: string,
    age: number,
    public grade: string,
  ) {
    super(name, age);
    this.grade = grade;
  }

  getDetails() {
    return `Name: ${this.name}, Age: ${this.age}, Grade: ${this.grade}`;
  }
}

// Problem 07
function getIntersection(array1: number[], array2: number[]): number[] {
  return array1.filter((value) => {
    for (let i = 0; i < array2.length; i++) {
      if (array2[i] === value) {
        return true;
      }
    }
  });
}

console.log(getIntersection([1, 2, 3, 4, 5], [3, 4, 5, 6, 7]));
