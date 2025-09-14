const fs = require('fs');
const https = require('https');

console.log('hello world');

var a = 123440;
var b = 36576;

//synchronous
// will block the main thread
// JS engine will also offload this to libuv
// not recommended to use this method
// blocking demo
fs.readFileSync('./file.txt','utf8');
console.log('This will execute only after file is read');

https.get('https://dummyjson.com/productsw/1',(res)=>{
    console.log('fetched data successfully',res);
})

setTimeout(()=>{
    console.log('settimeout called after 5 seconds');
},5000);

// asynchronous
fs.readFile('./file.txt','utf8',(err,data)=>{
    console.log('filedata',data)
});

function multiplyFn(x,y){
    const result = x*b;
    return result;
}

const multipyRes = multiplyFn(a,b);
console.log('multiplication response',multipyRes);