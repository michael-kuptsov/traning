// let isAvailable = true;

// const testPromise = new Promise((resolve, reject) => {
//   setTimeout(() => {
//     if (isAvailable) resolve("Заказ готов");
//     else reject(new Error("Товара нет в наличии"));
//   }, 1001);
// });

// testPromise
//   .then((result) => {
//     console.log(result);
//   })
//   .catch((error) => {
//     console.log(error.message);
//   });

// console.log("Ждем заказ");

// const a = {};
// const b = { key: "b" };
// const c = { key: "c" };

// a[b] = 123;
// a[c] = 456;
// console.log(a[b]);
// console.log(a[c]);
// // Так происходит потому что ключи объектов в JavaScript приводятся к строкам.
// // В данном случае и b, и c приводятся к "[object Object]", поэтому a[b] и a[c] ссылаются на одно и то же свойство.
// // Чтобы использовать объекты в качестве ключей, можно использовать Map:
// const map = new Map();
// map.set(b, 123);
// map.set(c, 456);
// console.log(map.get(b));
// console.log(map.get(c));
// // Map позволяет использовать объекты в качестве ключей без приведения их к строкам.

// const a2 = { [b.key]: 123, [c.key]: 456 };
// console.log(a2[b.key]);
// console.log(a2[c.key]);
// // В данном случае мы используем объект для хранения значений по ключам объектов, но ключи сами по себе не используются напрямую.

// console.log(a2);

function prepareOrder(isAvailable, delay) {
  const promise = new Promise((resolve, reject) => {
    setTimeout(() => {
      if (isAvailable) {
        resolve("Заказ готов");
      } else {
        reject(new Error("Товара нет в наличии"));
      }
    }, delay);
  });
  return promise;
}
const order = prepareOrder(false, 2000);

order
  .then((message) => {
    console.log(message);
  })
  .catch((error) => {
    console.log(error.message);
  });

console.log("Ждем заказ");
