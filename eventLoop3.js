const fs = require('fs');

setImmediate(()=>console.log('setImmediate executed'));
setTimeout(()=> console.log('timer expired'),0);
Promise.resolve('Promise').then(()=>console.log('Promise is resolved'));

fs.readFile('./file.txt', 'utf8', (res)=>{
    setTimeout(()=> console.log('2nd timer expired'),0);
    process.nextTick(()=>console.log('2nd next tick'));
    setImmediate(()=>console.log('2nd setImmediate executed'));
    console.log('File reading CB');
});
process.nextTick(()=>console.log('1nd next tick'));
console.log('last line of the file');

// output

// last line of the file
// 1nd next tick
// Promise is resolved
// timer expired
// setImmediate executed
// File reading CB
// 2nd next tick
// 2nd setImmediate executed
// 2nd timer expired