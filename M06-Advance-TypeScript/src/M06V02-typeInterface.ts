// ! Object
// Type Alias
type User = {
  name: string;
  age: number;
};

type Role = {
  role: "Admin" | "User";
};

// Type Intersection
type UserWithRole = User & Role;

const user1: User = {
  name: "monir",
  age: 44,
};
const user2: User = {
  name: "hasib",
  age: 43,
};
const user3: UserWithRole = {
  name: "noman",
  age: 45,
  role: "Admin",
};

console.log({ user1 }, { user2 }, { user3 });

// Type Interface using in object types
interface IUser {
  name: string;
  age: number;
}

interface IRole {
  id: number;
  role: "Admin" | "User";
}

// Extend
interface IUserWithIRole extends IUser, IRole {
  isStudent: true | false;
}

const user4: IUser = {
  name: "monnir",
  age: 54,
};

const user5: IRole = {
  role: "User",
  id: 501,
};

const user6: IUserWithIRole = {
  name: "monnnir",
  age: 53,
  isStudent: true,
  role: "Admin",
  id: 502,
};
console.log({ user4 }, { user5 }, { user6 });

// ! Function
// Implicitly Type Define
const add = (a: number, b: number): number => {
  return a + b;
};
console.log(add(3, 4));

// Type Alias
type Multi = (a: number, b: number) => number;
const multi: Multi = (a, b) => a * b;
console.log(multi(2, 3));

// Type interface
interface IAdd {
  (a: number, b: number): number;
}
const add1: IAdd = (a, b) => {
  return a + b;
};
console.log(add1(2, 3));

// ! Array
// Implicitly Type Define
const numbers: number[] = [3, 4, 5, 6, 7, 8];
console.log(numbers);

// type alias
type Numbers = number[];
const numbers1: Numbers = [3, 4, 5, 6, 7, 8];
console.log(numbers1);

// Type Interface in Array
interface INumbers {
  [index: number]: number;
}
const numbers2: INumbers = [3, 4, 5, 6, 7, 8];
console.log(numbers2);

interface IFriends {
  [index: number]: string;
}
const friends: IFriends = ["hasib", "nahid", "mahdi"];
console.log(friends);
