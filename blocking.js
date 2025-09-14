const crypto = require('crypto');

console.log('Hello World');

var a = 123452;
var b = 567876;

// to block main thread lets use synchronous function
// these sync function will never have a callback
const key = crypto.pbkdf2Sync("password123", "salt", 500000, 50, 'sha512');
console.log('first key is generated', key.toString('hex'));

//to block the main thread lets increase no of iterations
// synchronous functions will block the main thread so dont use sync functions
const key2 = crypto.pbkdf2Sync("password123", "salt", 5000000, 50, 'sha512');
console.log('first key is generated', key2.toString('hex'));

//pbkdf2: password based key deravative function
// crypto is async and it will be managed by libuv
// crypto.pbkdf2 is async function
crypto.pbkdf2("password123", "salt", 500000, 50, 'sha512', (err, key)=>{
    console.log('key is generated', key.toString('hex'));
});

function multiplyFn(a,b){
    const res = a*b;
    return res;
};

var c = multiplyFn(a,b);
console.log('result is',c);