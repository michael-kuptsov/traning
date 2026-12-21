const product = {
  name: "Хлеб",
  price: 10,
};

const products = [
  { name: "Хлеб", price: 10 },
  { name: "Молоко", price: 8 },
  { name: "Сыр", price: 20 },
];

function changeProductPrice(product, newPrice) {
  let preResult = product.price;
  product.price = newPrice;
  return preResult;
}

function getProductWithNewPrice(products, productName, newPrice) {
  if (newPrice < 0 || !Number.isFinite(newPrice)) {
    throw new Error("Invalid price");
  }
  let newProducts = [...products];

  for (let i = 0; i < products.length; i++) {
    if (products[i].name.trim().toLowerCase() === productName.trim().toLowerCase()) {
      newProducts[i] = { ...products[i], price: newPrice };
    }
  }
  return newProducts;
}

function getAffordableProducts(products, budget) {
  const result = products.filter((product) => product.price <= budget);
  return result;
}

function getTotalProducts(products) {
  let sum = 0;
  for (let i = 0; i < products.length; i++) {
    sum += products[i].price;
  }
  return sum;
}

function getProductsWithExtraCharge(products, extraCharge) {
  let arrAfterCharge = [];
  for (let i = 0; i < products.length; i++) {
    let changePrice = products[i].price + extraCharge;

    arrAfterCharge.push({ ...products[i], price: changePrice });
  }
  return arrAfterCharge;
}

function getProductsWithExtraChargeMap(products, extraCharge) {
  let res = products.map((product) => {
    return {
      ...product,
      price: product.price + extraCharge,
    };
  });
  return res;
}

function getPurchaseSummary(products, extraCharge, maxPrice) {
  const extraChargedProducts = getProductsWithExtraChargeMap(products, extraCharge);
  const maxProductsPrice = getAffordableProducts(extraChargedProducts, maxPrice);
  const summaryOfAllProducts = getTotalProducts(maxProductsPrice);
  return { item: maxProductsPrice, total: summaryOfAllProducts };
}
// const res = getPurchaseSummary(products, 10, 22);
// console.log(res);

const shop = {
  name: "CodeShop",
  products: [{ name: "Tea", price: 60 }],
  getTotal() {
    const res = getTotalProducts(this.products);
    return res;
  },
};

console.log(shop.getTotal());
// const productWithCharge = getProductsWithExtraChargeMap(products, 3);
// const affordableProducts = getAffordableProducts(productWithCharge, 15);
// const totalPrice = getTotalProducts(affordableProducts);
// console.log(affordableProducts, "Total: ", totalPrice);

// let res = getProductsWithExtraCharge(products, 3);

// console.log(res);
// console.log(products);
// const res = getProductsWithExtraChargeMap(products, 100);
// console.log(res);
// const priceLessThan10 = getAffordableProducts(products, 10);
// const totalResult = getTotalProducts(priceLessThan10);

// console.log("Products", priceLessThan10.map((p) => p.name).join(", "), "Total", totalResult);

// const totalResult = getTotalProducts(products);

// const oldPrice = changeProductPrice(product, 15);
// console.log(oldPrice); // 10
// console.log(product.price); // 15
// const affordableProduct = getAffordableProducts(products, 10);
// console.log(affordableProduct);
// const newProducts = getProductWithNewPrice(products, "Сыр", 0);
// console.log(newProducts);
// console.log(products);
