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
  
  await Promise.all([
    decreaseBalance(20),
    decreaseBalance(80)
  ]);
  
  console.log(`Final balance: ${await getAccountBalance()}`);
}

main();