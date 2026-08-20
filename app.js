const express = require('express')
const { port } = require('./config/env')
const { createController } = require('./controllers/confessionController')
const { createConfessionRouter } = require('./routes/confessionRoutes')

const app = express()
const confessions = []
let nextConfessionId = 0

app.use(express.json())

// Keeping the in-memory store isolated here makes the HTTP layer easy to replace with a database later.
const controller = createController(confessions, () => ++nextConfessionId)
app.use('/api/v1/confessions', createConfessionRouter(controller))

if (require.main === module) {
  app.listen(port, () => console.log(`running on ${port}`))
}

module.exports = { app, confessions }
