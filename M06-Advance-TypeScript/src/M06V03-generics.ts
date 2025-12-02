// Dynamically Generalized
type GenericArray<T> = Array<T>;

// const names: string[] = ["monir", "mahdi", "noman"];
const names: GenericArray<string> = ["monir", "mahdi", "noman"];

// const ides: number[] = [4, 5, 6];
const ides: GenericArray<number> = [4, 5, 6];

// const available: boolean[] = [true, false, false];
const available: GenericArray<boolean> = [true, false, false];

// Generics in Array of Object
const userList: GenericArray<{ name: string; age: number; active: boolean }> = [
  {
    name: "monir",
    age: 34,
    active: true,
  },
  {
    name: "mahdi",
    age: 35,
    active: false,
  },
  {
    name: "noman",
    age: 36,
    active: true,
  },
];

console.log({ names }, { ides }, { available }, { userList });

type Coordenants<X, Y> = [X, Y];
const coordenants1: Coordenants<number, number> = [50, 30];
console.log(coordenants1);
const coordenants2: Coordenants<string, string> = ["monir", "nahid"];
console.log(coordenants2);

// Generic with Function
function identity<T>(value: T): T {
  return value;
}
console.log(identity<number>(10));
console.log(identity<string>("Monir"));
console.log(identity<boolean>(true));

// generic without type define
let num = identity(123);
let name = identity("Monir");
console.log(num, name);
console.log(typeof num, typeof name);

// Generic in Interface
interface Box<T> {
  value: T;
}
let strBox: Box<string> = { value: "100" };
let numberBox: Box<number> = { value: 5 };
console.log(numberBox);
