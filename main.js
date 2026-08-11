import { Worker } from 'node:worker_threads';

const buffer = new SharedArrayBuffer(4);
const sharedArray = new Int32Array(buffer);

sharedArray[0] = 0;

function startWorker() {
  return new Promise((resolve) => {
    const worker = new Worker('./worker.js', { workerData: buffer });
    worker.on('exit', resolve);
  });
}

async function main() {

  await Promise.all([
    startWorker(),
    startWorker()
  ]);

  console.log(`Expected final value: 1000000`);
  console.log(`Final value: ${sharedArray[0]}`);
}

main();