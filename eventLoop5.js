const fs = require('fs');

setImmediate(()=>console.log('setImmediate executed'));
setTimeout(()=>{
    setImmediate(()=>console.log('setImmediate executed1'));
    fs.readFile('./file.txt', 'utf8', (res)=>{
    console.log('File is read sucessfully1');
})
    Promise.resolve('Promise').then(()=>console.log('Promise is resolved1'));
    console.log('timer expired');
},0);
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
// Promise is resolved1
// setImmediate executed
// setImmediate executed1
// File is read sucessfully
// ile is read sucessfully1
