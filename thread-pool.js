const fs = require('fs');
const crypto = require('crypto');

//change the size of the thread pool
process.env.UV_THREADPOOL_SIZE = 5;

crypto.pbkdf2('password', 'salt', 5000000, 50, 'sha512', (err, key) =>{
    console.log('crypto1 done')
});

crypto.pbkdf2('password', 'salt', 5000000, 50, 'sha512', (err, key) =>{
    console.log('crypto2 done')
});

crypto.pbkdf2('password', 'salt', 5000000, 50, 'sha512', (err, key) =>{
    console.log('crypto3 done')
});

crypto.pbkdf2('password', 'salt', 5000000, 50, 'sha512', (err, key) =>{
    console.log('crypto4 done')
});

crypto.pbkdf2('password', 'salt', 5000000, 50, 'sha512', (err, key) =>{
    console.log('crypto5 done')
});

// fs.readFile('./file.txt', 'utf-8', ()=>{
//     console.log('file read');
// });
