import  { workerData } from 'node:worker_threads';

const sharedArray = new Int32Array(workerData);

for (let i = 0; i < 500000; i++) {
  sharedArray[0]++;
}