// import node internal http module
const http = require('http');

// create a server
const server = http.createServer((req,res)=>{
    // console.log('request0',req);
    if(req.url === '/getUserInfo'){
        res.end('No users found');
    }
   res.end('hello world');
});

// add the port to which server is listening
server.listen(3001);