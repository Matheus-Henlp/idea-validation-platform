const Idea = require('../models/Idea')

exports.createIdea = async (req, res) => {
  try {
    const { title, description } = req.body
    if (!title || !description) return res.status(400).json({ message: 'Title and description are required' })
    const idea = await Idea.create({ title, description, userId: req.userId })
    res.status(201).json(idea)
  } catch {
    res.status(500).json({ message: 'Failed to create idea' })
  }
}

exports.getAllIdeas = async (req, res) => {
  try {
    const ideas = await Idea.find().sort({ createdAt: -1 })
    res.json(ideas)
  } catch {
    res.status(500).json({ message: 'Failed to fetch ideas' })
  }
}

exports.getIdeaById = async (req, res) => {
  try {
    const { id } = req.params
    const idea = await Idea.findById(id)
    if (!idea) return res.status(404).json({ message: 'Idea not found' })
    res.json(idea)
  } catch {
    res.status(500).json({ message: 'Failed to fetch idea' })
  }
}
