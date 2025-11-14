// Array in TypeScript
const bazarList: string[] = ["eggs", "milk", "rice"];
const price: number[] = [30, 70, 75];
bazarList.push("sugar");
price.push(45);

console.log(bazarList, price);

const mixedArray: (string | number)[] = ["eggs", 12, "milk", 5, "rice", 50];
console.log("before push: ", mixedArray);
mixedArray.push("solt", 2);
// mixedArray.push(2);
console.log("after push: ", mixedArray);

// Object in TypeScript
const person = {
  name: "monir",
  age: 43,
  isStudent: true,
};
// person.push()
console.log(person);

// tuple in typeScript
let coordinates: [number, number] = [10, 20];
let userProfile: [string, number, boolean] = ["Alice", 30, true];

console.log(coordinates, userProfile);

let point: [number, number] = [10, 20];
point[0] = 15;
point[1] = 30;
console.log(point);

// Object in TypeScript
const user: {
  name: string;
  age: number;
  isActive: boolean;
} = {
  name: "monir",
  age: 34,
  isActive: true,
};
console.log(user);

const name: {
  firstName: string;
  middleName?: string; //Optional Type
  lastName: string;
} = {
  firstName: "Monir",
  middleName: "",
  lastName: "jjaman",
};
console.log(name);

// Literal Type
const obj: {
  organaization: "Programming Hero";
  address: string;
  email: string;
  hotLine: number;
} = {
  organaization: "Programming Hero",
  address: "Dhaka",
  email: "ph@gmail.com",
  hotLine: 5452245,
};
// obj.organaization = "Programming Hero Next Level"; //! not assignable to type 
console.log(obj);

// access modifiear
const obj2: {
  readonly organaization: string;
  technology: string;
  email: string;
  isActive: boolean;
  hotLine: number;
} = {
  organaization: "Next Level Web Development.",
  technology: "TypeScript, Next.Js, PostgraySQL, GO etc.",
  email: "nl@gmail.com",
  isActive: true,
  hotLine: 453245,
};
// obj2.organaization = "Programming hero next level."; //! Read only property
console.log(obj2);
