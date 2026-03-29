const Feedback = require('../models/Feedback')
const Idea = require('../models/Idea')

exports.addFeedback = async (req, res) => {
  try {
    const { ideaId, rating, comment } = req.body
    if (!ideaId || !rating) return res.status(400).json({ message: 'ideaId and rating are required' })
    if (rating < 1 || rating > 5) return res.status(400).json({ message: 'rating must be between 1 and 5' })
    const idea = await Idea.findById(ideaId)
    if (!idea) return res.status(404).json({ message: 'Idea not found' })
    const feedback = await Feedback.create({ ideaId, userId: req.userId, rating, comment })
    const agg = await Feedback.aggregate([
      { $match: { ideaId: feedback.ideaId } },
      { $group: { _id: '$ideaId', avg: { $avg: '$rating' } } },
    ])
    const avg = agg.length ? agg[0].avg : 0
    await Idea.findByIdAndUpdate(feedback.ideaId, { validationScore: avg }, { new: true })
    res.status(201).json({ feedback, validationScore: avg })
  } catch {
    res.status(500).json({ message: 'Failed to add feedback' })
  }
}

exports.getFeedbackByIdea = async (req, res) => {
  try {
    const { ideaId } = req.params
    const list = await Feedback.find({ ideaId }).sort({ createdAt: -1 })
    res.json(list)
  } catch {
    res.status(500).json({ message: 'Failed to fetch feedback' })
  }
}
