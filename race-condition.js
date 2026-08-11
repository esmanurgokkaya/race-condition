let accountBalance = 100;

function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function withdraw(amount) {
  console.log(`Withdrawal request: $${amount}`);

  const currentBalance = accountBalance;
  await delay(100);

  if (currentBalance >= amount) {
    await delay(50);
    accountBalance = currentBalance - amount;
    console.log(`$${amount} withdrawn. New balance: ${accountBalance}`);
  } else {
    console.log(`Insufficient balance: $${amount} withdrawal failed`);
  }
}

async function test() {
  console.log(`Starting balance: ${accountBalance}`);

  await Promise.all([
    withdraw(80),
    withdraw(80)
  ]);

  console.log(`Final balance: ${accountBalance}`);
}

test();