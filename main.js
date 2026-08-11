// fixed race condition example

let accountBalance = 100;

class Lock {
  constructor() {
    this._locked = false;
    this._waiting = [];
  }

  lock() {
    var unlock = () => {
      var nextResolve;
      if (this._waiting.length > 0) {
        nextResolve = this._waiting.shift();
        nextResolve(unlock);
      } else {
        this._locked = false;
      }
  };

  if (this._locked) {
    return new Promise(resolve => {
      this._waiting.push(resolve);
    });
  } else {
    this._locked = true;
    return new Promise(resolve => {
      resolve(unlock);
    });
  }
  }
}

var account = new Lock();

async function getAccountBalance() {
  return accountBalance;
}

async function setAccountBalance(newBalance) {
  accountBalance = newBalance;
}

async function decrease(balance, amount) {
  return balance - amount;
}

async function decreaseBalance(amount) {
  var unlock, balance, newBalance;
  
  unlock = await account.lock();

  balance = await getAccountBalance();
  newBalance = await decrease(balance, amount);
  await setAccountBalance(newBalance);

  await unlock();
}

async function main() {
  var transaction1, transaction2;
  transaction1 = decreaseBalance(80);
  transaction2 = decreaseBalance(40);

  await transaction1;
  await transaction2;

  console.log(`Final balance: ${await getAccountBalance()}`);
}

main();