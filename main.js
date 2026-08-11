let accountBalance = 100;
let isLocked = false;

function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function acquireLock() {
  while (isLocked) {
    await delay(10);
  }
  isLocked = true;
}

function releaseLock() {
  isLocked = false;
}

async function withdrawSafe(amount) {
  await acquireLock();

  try {
    const currentBalance = accountBalance;
    await delay(100);

    if (currentBalance >= amount) {
      await delay(50);
      accountBalance = currentBalance - amount;
      console.log(`$${amount} withdrawn. New balance: ${accountBalance}`);
    } else {
      console.log(`Insufficient balance: $${amount} withdrawal failed`);
    }
  } finally {
    releaseLock();
  }
}

async function test() {
  console.log(`Starting balance: ${accountBalance}`);
  await Promise.all([withdrawSafe(80), withdrawSafe(80)]);
  console.log(`Final balance: ${accountBalance}`);
}

test();