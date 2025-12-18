const http = require('http');

const server = http.createServer((req, res) => {
    res.setHeader('Content-Type', 'text/html');
    
    if (req.url === '/') {
        res.writeHead(200);
        res.end('<h1>Welcome to Homepage</h1>');
    } else if (req.url === '/about') {
        res.writeHead(200);
        res.end('<h1>We are here to support you</h1>');
    } 
    else if (req.url === '/contact') {
        res.writeHead(200);
        res.end('<h1>my phone number is 240 536 0441</h1>');
    } 
    else {
        res.writeHead(404);
        res.end('<h1>Oops! Page not found</h1>');
    }
});

const PORT = 3000;
server.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
