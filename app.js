
const express = require('express')
const helmet = require('helmet')
const rateLimit = require('express-rate-limit')
const colors = require('ansi-colors')
const app = express()
const port = 3010

// security middleware
app.use(helmet({
    contentSecurityPolicy: {
        directives: {
            ...helmet.contentSecurityPolicy.getDefaultDirectives(),
            "img-src": ["'self'", "data:", "https://images.pexels.com"]
        }
    }
}))

// rate limiting for mutation endpoints
const writeLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 50,
    message: { error: 'Too many requests, please try again later.' }
})
app.use('/api/v1/recipe/add', writeLimiter)

// middleware
app.use(express.static('public'))
app.use(express.json({ limit: '10kb' }))

// routes
app.use('/api/v1', require('./routes/api/v1/recipes'))

// server
const url = colors.blue('http://localhost:3010/')
const message = `Server is running on port ${port}. Visit ${url} in your browser.`
app.listen(port, () => console.log(message))