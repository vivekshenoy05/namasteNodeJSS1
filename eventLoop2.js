const fs = require('fs');
var a = 100;

setImmediate(()=>console.log('setImmediate executed'));

Promise.resolve('Promise').then(()=>console.log('Promise is resolved'));

fs.readFile('./file.txt', 'utf8', (res)=>{
    console.log('File is read sucessfully');
})

setTimeout(()=> console.log('timer expired'),0);

process.nextTick(()=>console.log('next tick'));

function ptintA(a){
    console.log('a=', a);
};

ptintA(a);
console.log(`done with execution`);
