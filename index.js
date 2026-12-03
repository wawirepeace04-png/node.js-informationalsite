const http = require('http');
const fs = require('fs');
const path = require('path');

const server = http.createServer((req, res) => {
    let fileName = '';
    let statusCode = 200;
    if (req.url === '/') {
        fileName = 'index.html';
    } else if (req.url === '/about') {
        fileName = 'about.html';
    } else if (req.url === '/contact-me') {
        fileName = 'contact-me.html';
    } else {
        fileName = '404.html';
        statusCode = 404;
    }

    const filePath = path.join(__dirname, fileName);
    //Read the html file and send it in the response
    fs.readFile(filePath, (err, content) => {
        if (err) {
            res.writeHead(500, { 'Content-Type': 'text/plain' });
            res.end('Server Error');
            return;
        }
        res.writeHead(statusCode, { 'Content-Type': 'text/html' });
        res.end(content);
    })
})
//listen to port 8080 as required by the assignment
server.listen(8080, () => {
    console.log('Server running at http://localhost:8080/');
})