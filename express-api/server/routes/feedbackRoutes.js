const express = require('express')
const { addFeedback, getFeedbackByIdea } = require('../controllers/feedbackController')
const auth = require('../middleware/auth')

const router = express.Router()

router.post('/', auth, addFeedback)
router.get('/:ideaId', getFeedbackByIdea)

module.exports = router
