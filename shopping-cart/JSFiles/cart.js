import {
  getProductTotal,
  getCartSummary,
  findProductByName,
  updateProductQuantity,
  removeProductByName,
  renderCart,
  inputRemove,
} from "./cartFunction.js";
import { product, product2, product3, product4 } from "./products.js";
let products = [product, product2, product3, product4];

const buttonRender = document.querySelector("#renderButton");

buttonRender.addEventListener("click", () => {
  try {
    renderCart(products);
  } catch (error) {
    console.log(error.message);
  }
});

const formRemove = document.querySelector("#removeForm");
formRemove.addEventListener("submit", (event) => {
  event.preventDefault();
  try {
    products = removeProductByName(products, inputRemove.value);
    renderCart(products);
    inputRemove.value = "";
    
  } catch (error) {
    console.log(error.message);
  }
});
