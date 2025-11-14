// enum Direction {
//   North,
//   East,
//   West,
//   South,
// }
// console.log(Direction.East);



const Color = {
  RED: "red and blue",
  GREEN: "green",
  BLUE: "blue",
} as const;

type Color = (typeof Color)[keyof typeof Color];

function paint(color: Color) {
  console.log(`Painting with "${color}"`);
}

paint(Color.RED); 