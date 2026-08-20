const express = require('express')

function createConfessionRouter(controller) {
  const router = express.Router()

  router.post('/', controller.create)
  router.get('/', controller.getAll)
  router.get('/category/:cat', controller.getCategory)
  router.get('/:id', controller.getOne)
  router.delete('/:id', controller.delete)

  return router
}

module.exports = { createConfessionRouter }
