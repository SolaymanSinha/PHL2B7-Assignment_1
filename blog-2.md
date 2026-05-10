## Question: How do Pick and Omit utility types prevent code duplication while creating specialized "slices" of a master interface? Discuss how this keeps your code DRY (Don't Repeat Yourself).

Answer: Sometimes we need multiple versionss of a type for different purposes. Without rewriting from scratch, you can achieve this using `Omit` and `Pick`.

Here is the not recommended way to creating multiple versions of a type:

```ts
interface User {
  id: string;
  name: string;
  age: number;
  email: string;
  password: string;
  phone_number: string;
}

// public facing properties
interface UserPublic {
  id: string;
  name: string;
  age: number;
  email: string;
}
```

We can achieve this using `Omit` or `Pick`. If we modify the original type that breaks the other related types, our IDE will give us errors instantly.

```ts
interface User {
  id: string;
  name: string;
  age: number;
  email: string;
  password: string;
  phone_number: string;
}

// Omit
type UserPublic = Omit<User, "password" | "phone_number">;

// Pick
type UserPublic = Pick<User, "id" | "name" | "age" | "email">;
```

It also helps us not repeat ourselves which helps us to maintain DRY principle.
