export const users = [
  { id: 1, name: "Anna", age: 28 },
  { id: 2, name: "Bob", age: 10 },
  { id: 3, name: "Charlie", age: 35 },
];

export function getAdults(users) {
  return users.filter((user) => user.age >= 18);
}
