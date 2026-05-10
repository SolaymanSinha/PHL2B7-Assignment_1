## Question: Why is any labeled a "type safety hole," and why is unknown the safer choice for handling unpredictable data? Explain the concept of type narrowing.

Answer: `any` gives full freedom when building applications (Great Power Comes With Great Responsibility). But it doesn't mean you should use `any` because you might accidentally break your application. For example: you are trying to get the `length` of an object which isn't possible. By using `unknown` and type narrowing, you can verify you are trying to access from the right type. You can do type narrowing using `typeof`, `instanceof`, and `in`.

Here is an example:

```ts
// typeof
function add(
  value1: string | number,
  value2: string | number,
) {
  if (typeof value1 === "number" && typeof value2 === "number") {
    // Number data type is gurenteed here
  } else if (typeof value1 === "string" && typeof value2 === "string"typeof ) {
    // String data type is gurenteed here
  }
}

// You can check if a value is an instance of class or not
if (user instaceof User) {
    // user is an instance of User class
}

// Check if a key exists in an object
if (key in obj) {
    // key exits in obj
}
```
