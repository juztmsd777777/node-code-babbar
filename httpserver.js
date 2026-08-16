const http = require('http');
const fs = require('fs');

const port =process.env.PORT || 3000;

const server = http.createServer((req,res) =>{
    res.setHeader('content-Type' ,'text/html');
    console.log(req.url);
    if(req.url=='/'){
        const data=fs.readFileSync('index.html');
        res.end(data.toString());
    }
    else if(req.url=='/about'){
        res.end('This is about page');
    }
    else{
        res.statuscode =404;
        res.end("this page was not found");
    }
})

server.listen(port, () =>{
    console.log('server is running on port 3000');
});