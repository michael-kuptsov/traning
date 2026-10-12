const product = {
  name: "Молоко",
  price: 8,
  quantity: 5,
};

function getProductTotal(product) {
  if (typeof product.name !== "string" || product.name.trim() === "") {
    throw new Error("Имя должно быть строкой и не пустым! ");
  }
  const productName = product.name;
  if (!Number.isFinite(product.price) || product.price < 0) {
    throw new Error("Число должно быть конечным и не меньше нуля!");
  }
  const productPrice = product.price;

  if (!Number.isInteger(product.quantity) || product.quantity < 0) {
    throw new Error("Число должно быть целым и не меньше нуля!");
  }
  const productQuantity = product.quantity;

  const resOfProduct = productPrice * productQuantity;
  return resOfProduct;
}
try {
  const cartTotal = getProductTotal(product);
  console.log(cartTotal);
} catch (error) {
  console.log(error.message);
}
const product2 = {
  name: "Хлеб",
  price: 6,
  quantity: 5,
};
const product3 = {
  name: "Яблоки",
  price: 8,
  quantity: 2,
};

const product4 = {
  name: "Сыр",
  price: 16,
  quantity: 3,
};

try {
  const cartTotal2 = getProductTotal(product2);
  console.log(cartTotal2);
} catch (error) {
  console.log(error.message);
}

try {
  const cartTotal3 = getProductTotal(product3);
  console.log(cartTotal3);
} catch (error) {
  console.log(error.message);
}

try {
  const cartTotal4 = getProductTotal(product4);
  console.log(cartTotal4);
} catch (error) {
  console.log(error.message);
}

const products = [product, product2, product3, product4];

function getCartSummary(products) {
  let result = {};
  let totalPrice = 0;
  let totalQuantity = 0;
  for (let i = 0; i < products.length; i++) {
    totalPrice += getProductTotal(products[i]);
    totalQuantity += products[i].quantity;
  }
  result.totalPrice = totalPrice;
  result.totalQuantity = totalQuantity;

  return result;
}

try {
  const cartSummary = getCartSummary(products);
  console.log(cartSummary);
} catch (error) {
  console.log(error.message);
}
