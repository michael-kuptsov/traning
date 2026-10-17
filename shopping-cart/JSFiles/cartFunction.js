export {
  getProductTotal,
  getCartSummary,
  findProductByName,
  updateProductQuantity,
  removeProductByName,
  renderCart,
  inputRemove,
};

const cartList = document.querySelector("#cartList");
const cartTotal = document.querySelector("#cartTotal");
const inputRemove = document.querySelector("#removeInput");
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

function findProductByName(products, name) {
  if (typeof name !== "string") {
    throw new Error("Имя должно быть строкой и не пустым!");
  }
  if (name.trim() === "") {
    return null;
  }
  let lowerCaseName = name.trim().toLowerCase();
  for (let i = 0; i < products.length; i++) {
    if (products[i].name.trim().toLowerCase() === lowerCaseName) {
      return products[i];
    }
  }
  return null;
}

function updateProductQuantity(products, name, quantity) {
  if (!Number.isInteger(quantity) || quantity < 0) {
    throw new Error("Количество должно быть целым числом и не меньше нуля!");
  }

  const product = findProductByName(products, name);
  if (!product) {
    return false;
  }

  product.quantity = quantity;
  return true;
}

function removeProductByName(products, name) {
  let checkedProduct = name.toLowerCase().trim();
  if (!checkedProduct) {
    throw new Error("Имя должго быть строкой и не пустой");
  }
  let res = products.filter((item) => item.name.toLowerCase().trim() !== checkedProduct);
 
  return res;
}

function renderCart(products) {
  cartList.textContent = "";
  cartTotal.textContent = "";

  for (let i = 0; i < products.length; i++) {
    const li = document.createElement("li");
    li.textContent = `${products[i].name} - ${products[i].quantity} x ${products[i].price} = ${getProductTotal(products[i])}`;
    cartList.appendChild(li);
  }

  const summaryInCart = getCartSummary(products);
  cartTotal.textContent = `Total: ${summaryInCart.totalQuantity} items, ${summaryInCart.totalPrice} USD`;
}
