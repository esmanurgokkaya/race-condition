// race condition example 

let accountBalance = 100;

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
  var balance, newBalance;
  balance = await getAccountBalance();
  newBalance = await decrease(balance, amount);
  await setAccountBalance(newBalance);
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