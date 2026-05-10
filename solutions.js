"use strict";
// Problem 01
function filterEvenNumbers(numbers) {
    return numbers.filter((val) => val % 2 === 0);
}
// Problem 02
function reverseString(value) {
    let reversedArray = [];
    for (let i = value.length - 1; i >= 0; i--) {
        reversedArray.push(value[i]);
    }
    return reversedArray.join("");
}
function checkType(value) {
    if (typeof value === "string")
        return "String";
    else if (typeof value === "number")
        return "Number";
}
// Problem 04
function getProperty(obj, key) {
    if (key in obj) {
        return obj[key];
    }
}
function toggleReadStatus(book) {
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
    name;
    age;
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }
}
class Student extends Person {
    grade;
    constructor(name, age, grade) {
        super(name, age);
        this.grade = grade;
        this.grade = grade;
    }
    getDetails() {
        return `Name: ${this.name}, Age: ${this.age}, Grade: ${this.grade}`;
    }
}
const student = new Student("Alice", 20, "A");
console.log(student.getDetails());
