
const express = require('express')
const colors = require('ansi-colors')
const app = express()
const port = 3010

// middleware
app.use(express.static('public'))
app.use(express.json())

// routes
app.use('/api/v1', require('./routes/api/v1/recipes'))

// 404 handler for unmatched API routes
app.use('/api', (req, res) => {
    res.status(404).json({ error: `Route ${req.originalUrl} not found` })
})

// error handling middleware
app.use((err, req, res, _next) => {
    console.error(err.stack)
    res.status(err.status || 500).json({
        error: err.message || 'Internal server error'
    })
})

// server
const url = colors.blue('http://localhost:3010/')
const message = `Server is running on port ${port}. Visit ${url} in your browser.`
app.listen(port, () => console.log(message))