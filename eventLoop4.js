const fs = require('fs');

setImmediate(()=>console.log('setImmediate executed'));
setTimeout(()=> console.log('timer expired'),0);
Promise.resolve('Promise').then(()=>console.log('Promise is resolved'));

fs.readFile('./file.txt', 'utf8', (res)=>{
    console.log('File is read sucessfully');
})

process.nextTick(()=>{
    process.nextTick(()=>console.log('inner next tick'));
    console.log(' next tick');
});

console.log('last line of the file');

// output
// last line of the file
//  next tick
// inner next tick
// Promise is resolved
// timer expired
// setImmediate executed
// File is read sucessfully