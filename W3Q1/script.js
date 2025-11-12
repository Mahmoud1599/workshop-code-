// W3Q1
const names = ["omar", "ali", "sara", "lina", "mona", "nour", "huda"];
//    array       0     1       2        3       4       5       6
//

let randomNum = Math.random() * names.length;
// console.log(randomNum); // 0.0 ~ 7
// console.log(Math.floor(randomNum)); // 0 ~ 7
console.log(names[Math.floor(randomNum)]); // get random name

//& How to work with objects & array of objects

let student1 = {
  name: "omar",
  age: 20,
  grade: "A",
  subjects: ["math", "science", "english"],
};

let students = [
  { name: "khalid", age: 22 },
  { name: "noor", age: 12 },
  { name: "waleid", age: 32 },
];

for (let i = 0; i < students.length; i++) {
  console.log(students[i].name);
  console.log(students[i].age);
}
for (let student of students) {
  console.log(student.age);
}
