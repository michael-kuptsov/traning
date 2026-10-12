const user = {
    name: 'Michael',
    age: 25,
    sayHello : function (){
        return `Hello to dear ${this.name}!!!`;
    }
};

user.sayHello();

const account1 = {
  owner: "Bob",
  balance: 1000,

  deposit(amount) {
    this.balance += amount;
    return this.balance;
  }
};

const account2 = {
  owner: "Alice",
  balance: 500,
  deposit: account1.deposit
};

console.log(account1.deposit(200));
console.log(account2.deposit(300));

console.log(account1.balance);
console.log(account2.balance);


const depositFunction = account1.deposit;
// depositFunction(100);
// console.log(account1.balance);

