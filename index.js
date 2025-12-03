const http = require('http');
const server = http.createServer((req, res) => {
    res.statusCode = 200;
    res.setHeader('Content-Type', 'text/plain');
    res.end('Hello, this is a basic web app!');
    res.end('Thank you for visiting our site! this new feature');
});
server.listen(3000, () => {
    console.log('Server running at http://localhost:3000/');
});
