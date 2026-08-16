const EventEmitter = require('node:events');

class MyEmitter extends EventEmitter {}

const myEmitter = new MyEmitter();
myEmitter.on('started', () => {
  setTimeout(() => {
    console.log('class completed');
  }, 3000);
});


console.log('the class is going on');

myEmitter.emit('started');
