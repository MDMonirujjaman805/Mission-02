// Type Alias in Object
type User = {
  id: number;
  name: string;
  age: number;
  isStudent: boolean;
  address: { street: string; city: string; country: string };
  contract: { phone: number; email: string };
};
const user1: User = {
  id: 345,
  name: "monir",
  age: 23,
  isStudent: true,
  address: {
    street: "1/2 Mollapara",
    city: "gazipur",
    country: "Bangladesh",
  },
  contract: {
    phone: 880123567890,
    email: "monir@example.com",
  },
};
const user2: User = {
  id: 346,
  name: "mahdi",
  age: 24,
  isStudent: false,
  address: {
    street: "1/2 Shofipur",
    city: "gazipur",
    country: "Bangladesh",
  },
  contract: {
    phone: 880123567891,
    email: "mahdi@example.com",
  },
};
const user3: User = {
  id: 347,
  name: "nomah",
  age: 25,
  isStudent: true,
  address: {
    street: "1/2 Mowchak",
    city: "gazipur",
    country: "Bangladesh",
  },
  contract: {
    phone: 880123567892,
    email: "noman@example.com",
  },
};
const user4: User = {
  id: 348,
  name: "Riazul",
  age: 22,
  isStudent: true,
  address: {
    street: "1/2 Mollapara",
    city: "gazipur",
    country: "Bangladesh",
  },
  contract: {
    phone: 880123567894,
    email: "riazul@example.com",
  },
};
const user5: User = {
  id: 349,
  name: "Nahid",
  age: 21,
  isStudent: true,
  address: {
    street: "Baroipara",
    city: "gazipur",
    country: "Bangladesh",
  },
  contract: {
    phone: 880123567897,
    email: "nahid@example.com",
  },
};

// console.log(user1, user2, user3, user4, user5);

// Type Alias in Function
type FunctionAlias = (a: number, b: number) => number;
const arrowfunc: FunctionAlias = (a, b) => {
  return a + b;
};
// console.log(arrowfunc(4, 5));

type UserInfoFunc = {
  name: string;
  age: number;
};

function printUserInfo(user: UserInfoFunc): string {
  return `${user.name} is ${user.age} years old.`;
}

const person = { name: "Monir", age: 24 };
console.log(printUserInfo(person));
