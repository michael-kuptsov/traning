// // // // // const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20];

// // // // // for (let i = 0; i < numbers.length; i++) {
// // // // //   console.log(numbers[i]);
// // // // // }

// // // // // for (let i = numbers.length - 1; i >= 0; i--) {
// // // // //   console.log(numbers[i]);
// // // // // }

// // // // // for (let i = 0; i < numbers.length; i++) {
// // // // //   if (numbers[i] % 2 === 0) {
// // // // //     console.log(numbers[i]);
// // // // //   }
// // // // // }

// // // // // let numbersSum = 0;
// // // // // for (let i = 1; i <= 100; i++) {
// // // // //   numbersSum += i;
// // // // // }
// // // // // console.log(numbersSum);

// // // // // let factorialNumbers = 1;
// // // // // for (let i = 1; i <= 10; i++) {
// // // // //     factorialNumbers *= i;
// // // // //     console.log(`Factorial of ${i} is: ${factorialNumbers}`);

// // // // // }

// // // // // const seven = 7;
// // // // // for (let i = 1; i <= 10; i++) {
// // // // //     const res = seven * i;
// // // // //     console.log(`${seven} * ${i} = ${res}`);
// // // // // }

// // // // // console.log('===============Task1==================')

// // // // // const numbers = [4, 11, 7, 18, 3, 14, 2, 9]

// // // // // const lessMore = function(arr){
// // // // //   let newArr = [];
// // // // //   for(let i = 0; i < arr.length; i++){
// // // // //     if (arr[i] > 8 && arr[i] < 15){
// // // // //       newArr.push(arr[i]);

// // // // //     }
// // // // //   }
// // // // //   return newArr
// // // // // }

// // // // // console.log(lessMore(numbers))

// // // // // const numbers = [4, 11, 7, 18, 3, 14, 2, 9];

// // // // // const findFirstBigger = function (arr, target) {
// // // // //   for (let i = 0; i < arr.length; i++) {
// // // // //     if (arr[i] > target) {
// // // // //     return i
// // // // //     }
// // // // //   }
// // // // //   return -1;
// // // // // };

// // // // // console.log(findFirstBigger(numbers, 11));

// // // // // const numbers = [8, 3, 12, 5, 2, 9, 2, 15];

// // // // // const findMinIndex = function(arr) {
// // // // //     let min = arr[0];
// // // // //     let minIndex = 0;
// // // // //     for (let i = 0; i < arr.length ; i++){
// // // // //       if (arr[i] < min){
// // // // //         min = arr[i]
// // // // //         minIndex = i;
// // // // //       }
// // // // //     }
// // // // //     return min, minIndex;
// // // // // }

// // // // // console.log(findMinIndex(numbers))

// // // // const numbers = [6, 12, 4, 18, 3, 12, 9, 20];

// // // // const arrFunc = function (arr) {
// // // //   let maxValue = arr[0];
// // // //   let maxIndex = 0;
// // // //   let biggerThan10 = 0;
// // // //   const newArr = [];
// // // //   for (let i = 0; i < arr.length; i++) {
// // // //     if (arr[i] > maxValue) {
// // // //       maxValue = arr[i];
// // // //       maxIndex = i;
// // // //     }
// // // //     if (arr[i] > 10) {
// // // //       biggerThan10++;
// // // //     }
// // // //   }
// // // //   const result = {
// // // //     "Max Value of array:": maxValue,
// // // //     "Max Index of array:": maxIndex,
// // // //     "How much numbers bigger than 10 :": biggerThan10,
// // // //   };
// // // //   return result;
// // // // };

// // // // console.log(arrFunc(numbers));

// // // // const person = {
// // // //   name: "Michael",
// // // //   age: 25,
// // // //   city: "batyam",
// // // // };

// // // // console.log(person.name);
// // // // person.name;
// // // // console.log(person.age);
// // // // person.age;
// // // // person["age"];
// // // // console.log(person["age"]);

// // // // delete person.age;
// // // // console.log(person);

// // const persons = [
// //   { name: "John", age: 25 },
// //   { name: "Alice", age: 30 },
// //   { name: "Bob", age: 20 },
// //   { name: "Charlie", age: 35 },
// // ];

// // const moreThan25 = function (arr) {
// //   let nameTemp = [];
// //   for (let i = 0; i < arr.length; i++) {
// //     if (arr[i].age > 25) {
// //       nameTemp.push(arr[i].name);
// //     }
// //   }
// //   return nameTemp;
// // };

// // console.log(moreThan25(persons));

// // // // const persons = [
// // // //   { name: "John", age: 25 },
// // // //   { name: "Alice", age: 30 },
// // // //   { name: "Bob", age: 20 },
// // // //   { name: "Charlie", age: 35 },
// // // // ];

// // // // const newArrObj = function (arr) {
// // // //   let newArr = [];
// // // //   for (let i = 0; i < arr.length; i++) {
// // // //     if (arr[i].age > 25) {
// // // //       newArr.push(arr[i]);
// // // //     }
// // // //   }
// // // //   return newArr;
// // // // };

// // // // console.log(newArrObj(persons));

// // // const products = [
// // //   { name: "Mouse", price: 80 },
// // //   { name: "Keyboard", price: 250 },
// // //   { name: "Monitor", price: 900 },
// // //   { name: "Cable", price: 30 },
// // //   { name: "Headphones", price: 300 },
// // // ];

// // // const costMoreThan200 = function (arr) {
// // //   let mt200 = [];
// // //   for (let i = 0; i < arr.length; i++) {
// // //     if (arr[i].price > 200) {
// // //       mt200.push(arr[i].name);
// // //     }
// // //   }
// // //   return mt200;
// // // };

// // // let numbers = [2, 4, 7, 11, 15];

// // // function checkEven(item) {
// // //   return item % 2 === 0;
// // // }

// // // const persons = [
// // //   { name: "John", age: 25 },
// // //   { name: "Alice", age: 30 },
// // //   { name: "Bob", age: 20 },
// // //   { name: "Charlie", age: 35 },
// // // ];

// // // const plus25 = persons.filter((person) => person.age > 25).map((person) => person.name);
// // // console.log(plus25);

// // // numbers = [3, 8, 12, 5, 20, 7, 15];

// // let moreThanSeven = numbers.filter((num) => num > 7).map((num) => num * 2);

// // console.log(moreThanSeven);

// // // moreThanSeven = numbers.map((num) => num * 2).filter((num) => num > 7);

// // // console.log(moreThanSeven);

// // const numbers = [4, 17, 8, 21, 3, 12, 30, 7];

// // const task1 = (arr) => {
// //   const newArr = [];
// //   for (let i = 0; i < arr.length; i++) {
// //     if (arr[i] > 10 && arr[i] < 25) {
// //       newArr.push(arr[i]);
// //     }
// //   }
// //       return newArr;
// // };

// // console.log(task1(numbers))

// // // const task2 = (arr) => {
// // //   maxValue = arr[0];
// // //   maxIndex = i;
// // //   for (let i = 1; i < arr.length; i++){
// // //     if
// // //   }
// // // }

// const numbers = [4, 17, 8, 21, 3, 12, 30, 7];
// const moreLess = (arr) => {
//   let newArr = [];
//   for (let i = 0; i < arr.length; i++) {
//     if (arr[i] > 10 && arr[i] < 25) {
//       newArr.push(arr[i]);
//     }
//   }
//   return newArr;
// };

// console.log(moreLess(numbers));

// const task2 = (arr) => {
//   let maxValue = arr[0];
//   let maxIndex = 0;
//   for (let i = 1; i < arr.length; i++) {
//     if (arr[i] > maxValue) {
//       maxValue = arr[i];
//       maxIndex = i;
//     }
//   }
//   const newArr = [];
//   newArr.push(maxValue);
//   newArr.push(maxIndex);

//   return newArr;
// };

// console.log(task2(numbers));

// const products = [
//   { name: "Mouse", price: 80 },
//   { name: "Keyboard", price: 250 },
//   { name: "Monitor", price: 900 },
//   { name: "Cable", price: 30 },
//   { name: "Headphones", price: 300 },
// ];

// const lessThan300 = (arr) => {
//   const newArr = [];
//   for (let i = 0; i < arr.length; i++) {
//     if (arr[i].price < 300) {
//       newArr.push(arr[i].name);
//     }
//   }
//   return newArr;
// };

// console.log(lessThan300(products));

// const firstMore = products.find((item) => item.price > 200);
// console.log(firstMore);
// const firstMoreIndex = products.findIndex((item) => item.price === 30);
// console.log(firstMoreIndex)
// const firstMoreFilter = products.filter((item) => item.price > 200);
// console.log(firstMoreFilter)
// const filterMap = products.filter((item) => item.price > 200).map((item) => item.name.toUpperCase());
// console.log(filterMap)

// const numbers1 = [3, 7, 12, 5, 18];

// function isEven(item) {
//   return item % 2 === 0;
// }
// // Не запуская код отвечаб своими словами 1= 12  2= 2  3= 12 18 1 потому что первоу число которк четнок жто 12 2 потомуч то индекс первого тчисла четного жто 2 3 мы отфильтровали все четные числа

// const myFind = (arr, func) => {
//   for (let i = 0; i < arr.length; i++){
//     if (func(arr[i])){
//       return arr[i];
//     }
//   }
//   return undefined
// }

// console.log(myFind(numbers1, isEven))

// const numbers = [5, 9, 12, 7, 20];

// function moreThanTen(item) {
//   return item > 10;
// }

// const myFilter = (arr, func) => {
//   let counter = [];
//   for (let i = 0; i < arr.length; i++) {
//     if (func(arr[i])) {
//       counter.push(arr[i]);
//     }
//   }
//   return counter;
// };

// console.log(myFilter(numbers, moreThanTen));

// const users = [
//   { name: "John", age: 17, active: true },
//   { name: "Alice", age: 25, active: false },
//   { name: "Bob", age: 31, active: true },
//   { name: "Charlie", age: 22, active: true }
// ];

// const userChek = (user) => {
//   for (let i = 0; i < user.length; i++){
//     if (user[i].age > 18 && user[i].active === true){

//     }
//   }
// }

// const taskMedium = (arr, callback) => {
//     let result = [];
//   for (let i = 0; i < arr.length; i++){
//     if(arr[i].age > 18 && arr[i].active === true){
//       result.push(arr[i].name)
//     }
//   }
// }

// console.log(taskMedium(users))

// const users = [
//   { name: "John", age: 17, active: true },
//   { name: "Alice", age: 25, active: false },
//   { name: "Bob", age: 31, active: true },
//   { name: "Charlie", age: 22, active: true },
//   { name: "Mike", age: 16, active: false }
// ];

// const filtredUsers = users.filter((user) => user.age > 18 && user.active === true).map((user) => user.name);
// console.log(filtredUsers)

// const products = [
//   { name: "Mouse", price: 80, inStock: true },
//   { name: "Keyboard", price: 250, inStock: false },
//   { name: "Monitor", price: 900, inStock: true },
//   { name: "Cable", price: 30, inStock: true },
//   { name: "Headphones", price: 300, inStock: true },
// ];

// const filteredThings = products
//   .filter((product) => product.price < 100 && product.inStock)
//   .map((product) => `'${product.name} - ${product.price}$'`);

// console.log(filteredThings);

// const products = [
//   { name: "Mouse", price: 80 },
//   { name: "Keyboard", price: 250 },
//   { name: "Monitor", price: 900 },
//   { name: "Cable", price: 30 }
// ];

// const Fproduct = products.findIndex((product) => product.price > 500);
// console.log(Fproduct)

// const names = ["John", "Alice", "Bob", "Charlie"];
// const bob = names.includes('Bob')
// console.log(bob);

// const charlie = names.indexOf('Charlie')
// console.log(charlie);

// const numbers = [4, 11, 7, 22, 9, 30];

// const moreThan10 = numbers.filter((num) => num > 10).map((num) => num * 2);
// console.log(moreThan10);

// const users = [
//   { name: "John", age: 17, active: true },
//   { name: "Alice", age: 25, active: false },
//   { name: "Bob", age: 31, active: true },
//   { name: "Charlie", age: 22, active: true }
// ];
// const ageLess18 = users.some((user) => user.age < 18);
// console.log(ageLess18);
// const allActive = users.every((user) => user.active === true);
// console.log(allActive);

// const products = [
//   { name: "Mouse", price: 80, inStock: true },
//   { name: "Keyboard", price: 250, inStock: false },
//   { name: "Monitor", price: 900, inStock: true },
//   { name: "Cable", price: 30, inStock: true }
// ];

// const oneMore500 = products.some((product) => product.price > 500);
// console.log(oneMore500);

// const allLess1000 = products.every((product) => product.price < 1000);
// console.log(allLess1000);

// const numbers = [7, 3, 9, 1, 5];

// const upNum = numbers.sort((a, b) => a - b);
// // const downNum = numbers.sort((a, b) => b - a);
// console.log(upNum);
// // console.log(downNum);

// const products = [
//   { name: "Monitor", price: 300 },
//   { name: "Mouse", price: 80 },
//   { name: "Keyboard", price: 300 },
//   { name: "Cable", price: 80 },
//   { name: "Headphones", price: 150 }
// ];

// const sortedProducts = [...products].sort((a, b) => {
//   if(a.price === b.price){
//     return a.name.localeCompare(b.name)

//   }else{
//     return a.price - b.price;
//   }
// });

// console.log(sortedProducts);

// const sortedByName = [...products].sort((a, b) => a.name.localeCompare(b.name));
// console.log(sortedByName);

// const reducedPrice = products.reduce((acc, product) => acc + product.price, 0);
// console.log(reducedPrice);

// const result = products.reduce((acc, product) => {
//   acc.totalPrice = acc.totalPrice + product.price;
//   acc.count = acc.count + 1;
//   if (product.price > acc.maxPrice){
//     acc.maxPrice = product.price;
//   }
//   if (acc.count === products.length){
//     acc.averagePrice = acc.totalPrice / acc.count;
//   }

//   return acc;
// }, {
//   totalPrice: 0,
//   count: 0,
//   maxPrice: 0,
//   averagePrice: 0
// });

// console.log(result);

// const numbers = [5, 10, 15, 20];
// const sumMoreThan10 = numbers.reduce((acc, num) => {
//   if (num > 10){
//     acc += num;
//   }
//   return acc;
// }, 0);
// console.log(sumMoreThan10);

// const users = [
//   { name: "John", age: 17 },
//   { name: "Alice", age: 25 },
//   { name: "Bob", age: 31 },
//   { name: "Mike", age: 16 }
// ];

// const objectAcc = users.reduce((acc, user) => {
//   if (user.age > 18){
//     acc.adults ++
//   }else{
//     acc.minors ++
//   }
//   return acc;
// }, {
//   minors: 0,
//   adults: 0
// });
// console.log(objectAcc);

// const products = [
//   { name: "Mouse", price: 80 },
//   { name: "Keyboard", price: 250 },
//   { name: "Monitor", price: 900 },
//   { name: "Cable", price: 30 }
// ];

// const resultProducts = products.reduce((acc, item) => {
//   acc.totalPrice += item.price;
//   if (item.price > acc.mostExpensive){
//     acc.mostExpensive = item.price;
//     acc.mostExpensiveName = item.name

//   }
//   if (item.price < acc.cheapest){
//     acc.cheapest = item.price
//     acc.cheapestName = item.name
//   }
//   return acc;
// },
// {
//   totalPrice: 0,
//   cheapest: Infinity,
//   cheapestName: "",
//   mostExpensive: -Infinity,
//   mostExpensiveName: ""
// })

// console.log(resultProducts)

const users = [
  { name: "John", age: 17, active: true },
  { name: "Alice", age: 25, active: false },
  { name: "Bob", age: 31, active: true },
  { name: "Mike", age: 16, active: false },
  { name: "Charlie", age: 22, active: true },
];

const totalAboutUsers = users.reduce(
  (acc, user) => {
    acc.totalAge += user.age;
    if (user.age >= 18) {
      acc.adults++;
    } else {
      acc.minors++;
    }
    if (user.active) {
      acc.activeUsers++;
    }
    acc.ageAvarage = acc.totalAge / (acc.adults + acc.minors);
    return acc;
  },
  {
    adults: 0,
    minors: 0,
    activeUsers: 0,
    totalAge: 0,
    ageAvarage: 0,
  }
);

console.log(totalAboutUsers);

const orders = [
  { id: 1, amount: 120, status: "completed" },
  { id: 2, amount: 80, status: "cancelled" },
  { id: 3, amount: 300, status: "completed" },
  { id: 4, amount: 50, status: "pending" },
  { id: 5, amount: 200, status: "completed" },
];

const totalAboutOrders = orders.reduce(
  (acc, item) => {
    if (item.status === "completed") {
      acc.completedCount++;
      acc.completedRevenue += item.amount;
    } else if (item.status === "cancelled") {
      acc.cancelledCount++;
    } else if (item.status === "pending") {
      acc.pendingCount++;
    }
    return acc;
  },
  {
    completedCount: 0,
    cancelledCount: 0,
    pendingCount: 0,
    completedRevenue: 0,
  }
);

console.log(totalAboutOrders);
