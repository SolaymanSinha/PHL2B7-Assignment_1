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
// Problem 07
function getIntersection(array1, array2) {
    return array1.filter((value) => {
        for (let i = 0; i < array2.length; i++) {
            if (array2[i] === value) {
                return true;
            }
        }
    });
}
console.log(getIntersection([1, 2, 3, 4, 5], [3, 4, 5, 6, 7]));
