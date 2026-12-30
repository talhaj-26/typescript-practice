// TypeScript code to demonstrate the use of arrays
let cars: Array<string> = ["BMW", "Mercedes", "Audi", "Tesla", "Tata"];
// console.log(cars);

// TypeScript code to demonstrate the use of arrays with numbers
let numbers: Array<number> = [50, 10, 80, 20, 40, 200, 1000];
// console.log(numbers);

// Join() returns a string by concatenating all the elements of an array
let joinedNumbers = numbers.join(" -- ");
// console.log("Joined numbers: " + joinedNumbers);

// sort() returns the sorted elements
let sortedNumbers = numbers.sort((a, b) => a - b);
// console.log("Sorted numbers: " + sortedNumbers);

// filter() returns elements
// that satisfy the condition.
let greaterThan20 = numbers.filter((x) => x < 20 || x > 30);
// console.log("Numbers less than 20 or greater than 30: " + greaterThan20);

interface Student {
  id: number;
  name: string;
  age: number;
  active: boolean;
}
// Value with Banglish name.
let studentList: Array<Student> = [
  { id: 1, name: "Rohit", age: 20, active: true },
  { id: 2, name: "Sakshi", age: 22, active: false },
  { id: 3, name: "Rahul", age: 21, active: true },
  { id: 4, name: "Priya", age: 19, active: false },
  { id: 5, name: "Amit", age: 23, active: true },
];
// console.log("Student List: ", studentList[0]!.name = "Rohit Sharma");

// Tuple.
// Tuple means fixed number of values
// with fixed types.
let tuple: [string, number, boolean] = ["Rohit", 20, true];
// console.log(tuple);

// Object.
let person: { name: string; age: number; active: boolean } = {
  name: "Rohit",
  age: 20,
  active: true,
};
// console.log(person);

// Type.
type Person = {
  name: string;
  age: number;
  active: boolean;
};

let person2: Person = {
  name: "Rohit",
  age: 20,
  active: true,
};
// console.log(person2);

// Function.
function add(a: number, b: number): number {
  return a + b;
}
// console.log("Sum: " + add(10, 20));
