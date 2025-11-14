// Spread Operator
// spread operator in Array
const bestFriends: string[] = [];
const schoolFriends: string[] = ["Mahdi", "Noman"];
const collegeFriends: string[] = ["Sakib", "Yakub"];
const newFriends: string[] = ["abdullah", "ahmadullah"];
bestFriends.push(...schoolFriends, ...collegeFriends, ...newFriends);
// console.log(schoolFriends, collegeFriends, newFriends);
// console.log(bestFriends);

// spread operator in Object
const user: { name: string; age: number } = { name: "monir", age: 34 };
const otherInfo: { address: string; email: string; phone: number } = {
  address: "Gazipur",
  email: "monir1@gmail.com",
  phone: +8801234234235,
};
const userInfo: {
  name: string;
  age: number;
  address: string;
  email: string;
  phone: number;
} = { ...user, ...otherInfo };
console.log(userInfo);

// Solution
// const user = { name: "monir", age: 34 };
// const otherInfo = {
//   address: "Gazipur",
//   email: "monir1@gmail.com",
//   phone: +8801234234235,
// };
// const userInfo = {...user,...otherInfo}
// console.log(userInfo);
// Rest Operator
