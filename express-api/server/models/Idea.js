const mongoose = require('mongoose')

const ideaSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true, trim: true },
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    validationScore: { type: Number, default: 0 },
  },
  { timestamps: true }
)

module.exports = mongoose.model('Idea', ideaSchema)
