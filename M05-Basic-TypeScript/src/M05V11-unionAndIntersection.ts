// Union  |
type UserRole = "admin" | "user" | "guest";

const userRole = (role: UserRole) => {
  if (role === "admin") {
    return "Admin Dashboard.";
  } else if (role === "user") {
    return "User Dashboard.";
  } else {
    return "Guest Deashoard.";
  }
};
console.log(userRole("guest"));


// Intersection  &
