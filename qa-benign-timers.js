function reportTick() {
  console.log('QA timer tick');
}

setTimeout(() => console.log('QA timeout'), 10);
const interval = setInterval(reportTick, 20);
setTimeout(() => clearInterval(interval), 60);
