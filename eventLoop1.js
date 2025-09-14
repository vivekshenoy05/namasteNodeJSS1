const fs = require('fs');
var a = 100;

setImmediate(()=>console.log('setImmediate executed'));

fs.readFile('./file.txt', 'utf8', (res)=>{
    console.log('File is read sucessfully');
})

setTimeout(()=> console.log('timer expired'),0);

function ptintA(a){
    console.log('a=', a);
};

ptintA(a);
console.log(`done with execution`);
