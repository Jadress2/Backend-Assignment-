const express = require('express')
const server = express()

// import prisma 
const prisma = require('./prisma/prismaClient')

// Middleware to parse JSON bodies
server.use(express.json())

server.get('/', (req, res) => {
    res.send('Server is running and ready to give you the data')
})

// Get all quotes
server.get('/quotes', async (req, res) => {
    try {
        let quotes = await prisma.quote.findMany()
        res.send(quotes)
    } catch (error) {
        res.status(500).send(error)
    }
})

// Add a new author
server.post('/authors', async (req, res) => {
    try {
        const { name, photo } = req.body
        const author = await prisma.author.create({
            data: { name, photo }
        })
        res.status(201).send(author)
    } catch (error) {
        res.status(400).send(error)
    }
})

const port = 4001;
server.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
})