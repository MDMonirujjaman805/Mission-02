let userName = "monir";
userName = 343;
// console.log("User Name is: ",userName);

function greeting(name) {
  // console.log("Hello, " + name);
}

function processUserInput(callback) {
  const name = "Monir";
  callback(name); // এখানে callback ফাংশনকে কল করা হচ্ছে
}

processUserInput(greeting);

// Destructuring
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
const {
  name,
  address: {
    city,
    comphany,
    comphany: { name: comphanyName },
  },
} = user;
console.log(name, city, comphanyName, comphany);
