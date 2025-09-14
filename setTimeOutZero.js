console.log('Hello World');

var a = 1900287;
var b = 66722;


//setTimeout is async function and it goes to libuv
// and libuv can make callback function passed to settimeout run once after callstack of main thread is empty
// or finished executing all the code

//  so even if its 0 ms code will run after some time
//  so we have trust issues with setTimeout
setTimeout(()=>{
    console.log('call me asap with 0 ms')
},0);

setTimeout(()=>{
    console.log('call me asap after 3 sec')
},3000);

function multiplyFn(a,b){
    const res = a**b;
    return res;
};

var c = multiplyFn(a,b);
console.log('multiply func res is',c);

// output
// Hello World
// multiply func res is Infinity
// call me asap with 0 ms
// call me asap after 3 sec