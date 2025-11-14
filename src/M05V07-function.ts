// * Function
/**
 * Normal Function
 * Arrow Function
 */

function addNormal(num1: number, num2: number): number {
  return num1 + num2;
}
console.log(addNormal(2, 3));

const addArrow = (num1: number, num2: number): number => num1 + num2;
console.log(addArrow(4, 5));

// * Object => function => Method();
const person: {
  name: string;
  age: number;
  balance: number;
  addBalance: (newBalance: number) => void;
} = {
  name: "monir",
  age: 34,
  balance: 500,
  addBalance(newBalance: number): number {
    const totalBalance = this.balance + newBalance;
    console.log("Total Balance is 1st :", totalBalance);
    return totalBalance;
  },
};
person.addBalance(700);

const myObject: {
  name: string;
  balance: number;
  addBalance: (value: number) => void;
} = {
  name: "monir",
  balance: 500,
  addBalance(value: number) {
    const total = value + this.balance;
    console.log("Total Balance is 2nd :", total);
  },
};
myObject.addBalance(500);

//! Anonymous Object Type:
let myObject2: {
  name: string;
  greet: (message: string) => void; // Method declaration
} = {
  name: "Alice",
  greet: function (message: string) {
    console.log(`${this.name} says: ${message}`);
  },
};

myObject2.greet("Hello!"); // Output: Alice says: Hello!

//! Using an Interface:
interface Greeter {
  name: string;
  greet(message: string): void; // Method declaration in interface
}

let anotherObject: Greeter = {
  name: "Bob",
  greet(message: string) {
    // Method implementation
    console.log(`${this.name} says: ${message}`);
  },
};

anotherObject.greet("Hi there!"); // Output: Bob says: Hi there!

//! Using a Class:
class Person {
  name: string;

  constructor(name: string) {
    this.name = name;
  }

  greet(message: string): void {
    // Method declaration in class
    console.log(`${this.name} says: ${message}`);
  }
}

let personInstance = new Person("Charlie");
personInstance.greet("Good morning!"); // Output: Charlie says: Good morning!

//! Key Points:
// Syntax: Methods in object types (anonymous or interfaces) are declared by specifying the method name, its parameters (if any), and its return type, similar to a function type expression: methodName(param1: Type, ...): ReturnType.
// Implementation: When assigning an object to a type that includes a method, you must provide an implementation for that method that matches the declared signature.
// this keyword: Within a method, the this keyword refers to the object instance on which the method is called.

//* Array => CallBack Function
const myArray: number[] = [2, 3, 4, 5, 6];
const newArray = myArray.map((element: number): number => element * element);
console.log(newArray);
