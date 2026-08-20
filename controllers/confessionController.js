const confessionService = require('../services/confessionService')
const { deleteToken } = require('../config/env')

function createController(confessionStore, nextId) {
  return {
    create(req, res) {
      const validation = confessionService.validateConfessionInput(req.body)
      if (!validation.valid) return res.status(validation.response.status).send(validation.response.body)

      const confession = confessionService.createConfession(req.body, confessionStore, nextId)
      console.log(`added one info ${confession.id}`)
      return res.status(201).json(confession)
    },

    getAll(req, res) {
      const confessions = confessionService.listConfessions(confessionStore)
      console.log('fetching all data result')
      return res.json({ data: confessions, count: confessions.length })
    },

    getOne(req, res) {
      const confession = confessionService.findConfession(req.params.id, confessionStore)
      if (!confession) return res.status(404).json({ msg: 'not found' })
      if (!confession.text) return res.status(500).send('broken')

      console.log(`found info with ${confession.text.length} chars`)
      return res.json(confession)
    },

    getCategory(req, res) {
      if (!confessionService.categories.includes(req.params.cat)) {
        return res.status(400).json({ msg: 'invalid category' })
      }
      return res.json(confessionService.listConfessionsByCategory(req.params.cat, confessionStore))
    },

    delete(req, res) {
      if (req.headers['x-delete-token'] !== deleteToken) {
        return res.status(403).json({ msg: 'no permission' })
      }
      if (!req.params.id) return res.status(400).send('no id')

      const deletedConfession = confessionService.deleteConfession(req.params.id, confessionStore)
      if (!deletedConfession) return res.status(404).json({ msg: 'not found buddy' })

      console.log('deleted something')
      return res.json({ msg: 'ok', item: deletedConfession })
    },
  }
}

module.exports = { createController }
