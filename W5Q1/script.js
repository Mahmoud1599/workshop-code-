import { PI, circleArea } from "./math.js";

var prices = [150, 300, 450, 600];
var colors = ["red", "blue", "black", "yellow"];
var carModel = [2008, 2009, 2010, 2011];

let disPrices = prices.map((price) => price * 0.8);

console.log(prices);
// console.log(disPrices);

let Uppercolors = colors.map((z) => z.toUpperCase());
// console.log(Uppercolors);

let filteredPrices = prices.filter((price) => price > 400);
console.log(filteredPrices);

let sum = prices.reduce((z, price) => z + price, 0);
console.log(sum);

class Student {
  constructor(x, y, z) {
    this.name = x;
    this.age = y;
    this.grade = z;
  }
  display() {
    console.log(`Student name:${this.name}`);
    console.log(this.age);
  }
}

let stu1 = new Student("ali", 10);
stu1.display();

let stu2 = new Student();

stu2.name = "omar";
stu2.age = 12;
// stu2.display();
let stu3 = new Student("Ola", 15);
// stu3.display();

console.log(circleArea(5));
