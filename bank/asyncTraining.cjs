const { setTimeout: delay } = require("node:timers/promises");

const account = {
  owner: "Миша",
  balance: 400,
  serverAvailable: false,
};

const account2 = {
  owner: "Лера",
  balance: 100,
  serverAvailable: true,
};

// Изображаем запрос к серверу.
async function requestBalance(account) {
  await delay(2000);
  if (!account.serverAvailable) {
    throw new Error("Сервер банка недоступен");
  }
  return account.balance;
}

async function showBalance(account, amount) {
  console.log("Загружаем баланс…");

  const balance = await requestBalance(account);

  if (balance >= amount) {
    console.log("Денег достаточно");
  } else {
    console.log("Денег недостаточно");
  }

  console.log("Владелец:", account.owner);
  console.log("Баланс:", balance);
}

async function canTransfer(account, amount) {
  const balance = await requestBalance(account);

  if (balance < amount) {
    return false;
  }

  return true;
}

async function transferLater(fromAcc, toAcc, amount) {
  if (!Number.isFinite(amount) || fromAcc === toAcc || amount <= 0) {
    console.log("Некорректные параметры перевода");
    return false;
  }

  const can = await canTransfer(fromAcc, amount);

  if (!can) {
    console.log("Недостаточно денег");
    return false;
  }

  fromAcc.balance -= amount;
  toAcc.balance += amount;

  console.log("Перевод выполнен");
  return true;
}

async function main() {
  try {
    const result = await transferLater(account, account2, 100);
    console.log("Результат:", result);
  } catch (error) {
    console.log(error.message);
  }
  console.log(`Misha: ${account.balance} ||  Lera: ${account2.balance}`);
  account.serverAvailable = true;
  try {
    const result2 = await transferLater(account, account2, 100);
    console.log("Результат 2:", result2);
  } catch (error) {
    console.log(error.message);
  }
  console.log(`Misha: ${account.balance} ||  Lera: ${account2.balance}`);
}

main();

console.log("Пока идёт ожидание, внешний код продолжает работать");
