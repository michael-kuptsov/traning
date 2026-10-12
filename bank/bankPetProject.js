const accounts = [];

function Account(firstName, lastName, personID, bankNumber, balance) {
  this.name = firstName + " " + lastName;
  this.personID = personID;
  this.bankNumber = bankNumber;
  this.balance = balance;
  this.history = [];
  accounts.push(this);
}

Account.prototype.getBalance = function () {
  return this.balance;
};

Account.prototype.deposit = function (amount) {
  if (this.isValidAmount(amount)) {
    this.balance += amount;
    this.history.push({ type: "deposit", amount: amount, balanceAfter: this.balance });
    return true;
  }
  return false;
};

Account.prototype.withdraw = function (amount) {
  if (amount <= this.balance && this.isValidAmount(amount)) {
    this.balance -= amount;
    this.history.push({ type: "withdraw", amount: amount, balanceAfter: this.balance });
    return true;
  } else {
    return false;
  }
};

Account.prototype.transferByBankNumber = function (amount, targetBankNumber) {
  const targetAcc = findAccountByBankNumber(accounts, targetBankNumber);
  if (!targetAcc) {
    return false;
  }
  return this.transfer(amount, targetAcc);
};

Account.prototype.transfer = function (amount, targetAcc) {
  if (amount <= this.balance && targetAcc !== this && this.isValidAmount(amount)) {
    if (!(targetAcc instanceof Account)) {
      return false;
    }
    this.balance -= amount;
    targetAcc.balance += amount;
    this.history.push({
      type: "transferOut",
      amount: amount,
      balanceAfter: this.balance,
      counterparty: targetAcc.bankNumber,
    });
    targetAcc.history.push({
      type: "transferIn",
      amount: amount,
      balanceAfter: targetAcc.balance,
      counterparty: this.bankNumber,
    });
    return true;
  }
  return false;
};

Account.prototype.isValidAmount = function (amount) {
  if (amount > 0 && Number.isFinite(amount)) {
    return true;
  }
  return false;
};

Account.prototype.getHistorySummary = function () {
  const summary = {
    owner: this.name,
    balance: this.balance,
    operationsCount: this.history.length,
    totalIncoming: this.history
      .filter((op) => op.type === "deposit" || op.type === "transferIn")
      .reduce((sum, op) => sum + op.amount, 0),
    totalOutgoing: this.history
      .filter((op) => op.type === "withdraw" || op.type === "transferOut")
      .reduce((sum, op) => sum + op.amount, 0),
    largestOperation: this.history.reduce((max, op) => (op.amount > max ? op.amount : max), 0),
    smallestOperation:
      this.history.length === 0
        ? 0
        : this.history.reduce((min, op) => (op.amount < min ? op.amount : min), Infinity),
    largestTransferOut: this.history
      .filter((op) => op.type === "transferOut")
      .reduce((max, op) => (op.amount > max ? op.amount : max), 0),
  };
  return summary;
};

Account.prototype.getInfo = function () {
  return `${this.name} || Счет: ${this.bankNumber} || Баланс: ${this.balance}`;
};


function findAccountByBankNumber(accounts, number) {
  for (let i = 0; i < accounts.length; i++) {
    if (accounts[i].bankNumber === number) {
      return accounts[i];
    }
  }
  return undefined;
}

function findRichestAccount (accounts) {
  if (accounts.length === 0){
    return undefined
  }else{
    let richest = accounts[0];
    for(let i = 1; i < accounts.length; i++){
      if (accounts[i].balance > richest.balance){
        richest = accounts[i];
      }
    }
    return richest;
  }
}

function getBankSummary(accounts) {
    const bankSummary = {
        accountsCount: accounts.length,
        totalBalance: accounts.reduce((sum, account) => sum + account.balance, 0),
        richest: findRichestAccount(accounts),
        activeAccountsCount: accounts.filter(account => account.history.length !== 0).length
    }
    return bankSummary;
}

const acc1 = new Account("Lera", "Kuptsova", "346652241", "56792924", 100000);
const acc2 = new Account("Misha", "Kuptsov", "123456789", "98765432", 50000);
const acc3 = new Account("John", "Doe", "987654321", "12345678", 75000);
const acc4 = new Account("Jane", "Smith", "112233445", "87654321", 60000);

// console.log(accounts)

// acc1.deposit(1000);
// acc1.withdraw(200);
// acc1.transferByBankNumber(500, acc2.bankNumber);
// acc1.transferByBankNumber(100, acc1.bankNumber);

// console.log(acc1.balance);
// console.log(acc2.balance);
// console.table(acc1.history);
// console.table(acc2.history);

// acc1.deposit(1000);
// acc1.withdraw(200);
// acc1.transferByBankNumber(500, acc2.bankNumber);
// acc1.transferByBankNumber(100, acc1.bankNumber);
// acc1.transferByBankNumber(300, acc3.bankNumber);
// console.log(acc1.getBalance());
// acc4.getInfo = function () {
//   return `Информация скрыта!`;
// };


// console.table(acc1.getHistorySummary());
// console.table(acc4.getHistorySummary());
// console.log(acc4.getInfo());
// delete acc4.getInfo;
// console.log(acc4.getInfo());

console.log(findRichestAccount(accounts))
console.log(getBankSummary(accounts))

function inner() {
    return 500;
}

function outer() {
    const result = inner();
    return result + 100;
}

console.log(outer());
