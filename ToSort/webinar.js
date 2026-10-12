// function sum(a, b) {
//   // console.log(a + b);
//   return a + b;
// }

// console.log(sum(1, 2, 3));
// //Ответ будет 3 не смотря на то что передали 3 аргумента,джава скрипт очень лоялен к лишним аргументам,если нужно использовать все аргументы,то можно использовать оператор rest,который собирает все лишние аргументы в массив.

// //===============================================================================================================\\

// function add(a, b) {
//   return a + b;
// }

// function subtract(a, b) {
//   return a - b;
// }

// function multiply(a, b) {
//   return a * b;
// }

// function divide(a, b) {
//   if (b === 0) {
//     console.log("Error: Division by zero is not allowed.");
//     return null; // Return null or handle the error as needed
//   }
//   return a / b;
// }

// function calculator(a, b, operation) {
//   if (operation === undefined || typeof operation !== "function") {
//     return "Error: The operation must be a function.";
//   }

//   return operation(a, b);
// }

// console.log(calculator(10, 5, privet)); // Output: ReferenceError: privet is not defined что делать?

// //========
// //Решение со звездочкой через поля обьектов

// const operation = {
//   add: (a, b) => a + b,
//   subtract: (a, b) => a - b,
//   multiply: (a, b) => a * b,
//   divide: (a, b) => {
//     if (b === 0) {
//       return "Division by 0";
//     }
//     return a / b;
//   },
// };

// const operation2 = {
//   "+": (a, b) => a + b,
//   "-": (a, b) => a - b,
//   "*": (a, b) => a * b,
//   "/": (a, b) => {
//     if (b === 0) {
//       return "Division by 0";
//     }
//     return a / b;
//   },
// };

// console.log(operation);
// console.log(operation.add)
// console.log(operation.add(10, 5)); // Output: 15
// console.log(operation.divide(10, 5)); // Output: 2

// console.log(operation2["+"](10, 5)); // Output: 15
// console.log(operation2["-"](10, 5)); // Output: 5
// console.log(operation2["*"](10, 5)); // Output: 50
// console.log(operation2["/"](10, 5)); // Output: 2


// // Для тех кому любопытно попробовать сделать дома
// //Пример =>
//     //Сделать дома функцию math которая принимает math(firstNumber)  {
// //}
// //const calc = math(10)
// //calc.plus(5)
// //res = 15



