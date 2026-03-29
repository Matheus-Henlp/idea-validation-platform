const express = require('express')
const { createIdea, getAllIdeas, getIdeaById } = require('../controllers/ideaController')
const auth = require('../middleware/auth')

const router = express.Router()

router.post('/', auth, createIdea)
router.get('/', getAllIdeas)
router.get('/:id', getIdeaById)

module.exports = router
