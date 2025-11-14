// ? : ternary Operator. => Help decision making.
// ?? : nullish coalescing Operator. => null/undefined
// ?. : optional chaining.

// ternary operator
let age = 18;
let message = age >= 18 ? "Adult" : "Minor";
console.log(message);

let loggedIn = false;
let status = loggedIn ? "Welcome back!" : "Please log in.";
console.log(status); // "Please log in."

// nullish coalescing
let value1 = NaN;
let value2 = value1 ?? "monir";
console.log(value2);
// console.log(typeof value2);

let name = "undefined";
let displayName = name ?? "Guest";
console.log(displayName);

// optional chaining
let user = {
  name: "Monir",
  address: {
    city: "Dhaka",
  },
};

console.log(user.address?.city);
// console.log(user.contact?.phone);

let user1 = null;
console.log(user1);
// console.log(user1?.name);
