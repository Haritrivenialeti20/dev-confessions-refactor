const categories = ['bug', 'deadline', 'imposter', 'vibe-code']

function validateConfessionInput(confessionData) {
  if (!confessionData) return { valid: false, response: { status: 400, body: { msg: 'bad' } } }
  if (!confessionData.text) return { valid: false, response: { status: 400, body: { msg: 'need text' } } }
  if (confessionData.text.length >= 500) {
    return {
      valid: false,
      response: { status: 400, body: { error: 'text too big, must be less than 500 characters long buddy' } },
    }
  }
  if (confessionData.text.length === 0) return { valid: false, response: { status: 400, body: 'too short' } }
  if (!categories.includes(confessionData.category)) {
    return { valid: false, response: { status: 400, body: 'category not in stuff' } }
  }
  return { valid: true }
}

function createConfession(confessionData, confessionStore, nextId) {
  const confession = {
    id: nextId(),
    text: confessionData.text,
    category: confessionData.category,
    created_at: new Date(),
  }
  confessionStore.push(confession)
  return confession
}

function listConfessions(confessionStore) {
  return [...confessionStore].sort((first, second) => second.created_at - first.created_at)
}

function findConfession(confessionId, confessionStore) {
  return confessionStore.find((confession) => confession.id === Number.parseInt(confessionId, 10))
}

function listConfessionsByCategory(category, confessionStore) {
  return confessionStore.filter((confession) => confession.category === category).reverse()
}

function deleteConfession(confessionId, confessionStore) {
  const confessionIndex = confessionStore.findIndex(
    (confession) => confession.id === Number.parseInt(confessionId, 10),
  )
  if (confessionIndex === -1) return null
  return confessionStore.splice(confessionIndex, 1)[0]
}

module.exports = {
  categories,
  validateConfessionInput,
  createConfession,
  listConfessions,
  findConfession,
  listConfessionsByCategory,
  deleteConfession,
}
