const http = require('node:http')
const path = require('node:path')
const fs = require('node:fs')
const URL = require('url')

const basePath = path.resolve()

const server = http.createServer((req, res) => {
    // Parse the URL
    const parsedUrl = URL.parse(req.url)
    res.statusCode = 200
    res.setHeader('Content-Type', 'text/html')

    if (parsedUrl.pathname === '/') {
        fs.readFile(basePath + '/index.html', 'utf-8', (err, data) => {
            if (err) {
                console.log(err)
                return
            }
            res.end(data)
        })
    } else if (parsedUrl.pathname === '/about') {
        fs.readFile(basePath + '/about.html', 'utf-8', (err, data) => {
            if (err) {
                console.log(err)
                return
            }
            res.end(data)
        })
    } else if (parsedUrl.pathname === '/contact-me') {
        fs.readFile(basePath + '/contact-me.html', 'utf-8', (err, data) => {
            if (err) {
                console.log(err)
                return
            }
            res.end(data)
        })
    } else {
        res.statusCode = 404
        fs.readFile(basePath + '/404.html', 'utf-8', (err, data) => {
            if (err) {
                console.log(err)
                return
            }
            res.end(data)
        })
    }
})

const PORT = 3000

server.listen(PORT, 'localhost', () => {
    console.log(`Server running at http://localhost:${PORT}`)
})