const http = require('http');

const server = http.createServer((req, res) => {
    // res.end("Hello word")
    res.writeHead(200, {'Content-Type' : 'text/html'});
    res.write('hello <u><b>word</b></u>');
    res.end();
})

server.listen(8000)

console.log("server is running");