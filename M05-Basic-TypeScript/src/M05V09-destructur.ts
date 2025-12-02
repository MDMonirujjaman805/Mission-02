//* Object Destructuring
const user = {
  id: 434,
  name: "monir",
  firends: {
    x: "hasib",
    y: "mahdi",
    z: "noman",
  },
  address: {
    city: "foridgonj",
    destric: "chandpur",
    devision: "chitagong",
    comphany: {
      name: "programming hero",
      address: "dhaka",
      hotLine: 445454,
    },
  },
};
// old style
const a = user.name;
const b = user.firends.x;
const c = user.address.city;
const d = user.address.comphany.name;
// console.log(user);
// console.log(a, b, c, d);

// const { name, address :{city}, id, firends: firendName } = user;
// const { city, comphany } = address;
// const { hotLine } = comphany;
// const { x: first, y: second } = firendName; //* Name Alias
// console.log(name, second, city,firendName);

const {
  name,
  address: {
    city,
    comphany,
    comphany: { name: comphanyName },
  },
} = user;
console.log(name, city, comphanyName, comphany);

//* Array Destructuring
const numbers = [3, 4, 5, 6, 7, 8, 9];
console.log(numbers);

// old style
const j = numbers[0];
const k = numbers[1];
const l = numbers[2];
const s = numbers[3];
console.log(j, k, l, s);

const [q, w, e, r, , t, y] = numbers;
console.log(q, w, e, t, y);
