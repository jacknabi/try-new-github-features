const http = require('http');

// Change hostname to '0.0.0.0' to listen on all network interfaces
const hostname = '0.0.0.0'; 
const port = 3000;

const server = http.createServer((req, res) => {
    res.statusCode = 200;
    res.setHeader('Content-Type', 'text/plain');
    res.end('Hello, World!\n');
});

// Now listening on port 5000 and available to your local network
server.listen(port, hostname, () => {
    console.log(`Server is listening on all interfaces at port ${port}`);
    console.log(`On this computer, use: http://localhost:${port}`);
    console.log(`On other computers, use: http://192.168.86.237:${port}`);
});