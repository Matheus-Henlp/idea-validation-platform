require('dotenv').config()
const express = require('express')
const cors = require('cors')
const testRoutes = require('./routes/testRoutes')
const authRoutes = require('./routes/authRoutes')
const ideaRoutes = require('./routes/ideaRoutes')
const feedbackRoutes = require('./routes/feedbackRoutes')
const mongoose = require('mongoose')

const app = express()
app.use(express.json())
app.use(cors())

app.use('/api', testRoutes)
app.use('/api/auth', authRoutes)
app.use('/api/ideas', ideaRoutes)
app.use('/api/feedback', feedbackRoutes)

const PORT = process.env.PORT || 5000
const uri = process.env.MONGO_URI
if (!uri) {
  console.error('Missing MONGO_URI environment variable')
  process.exit(1)
}

async function start() {
  try {
    await mongoose.connect(uri, { serverSelectionTimeoutMS: 5000 })
    console.log('MongoDB connected')
    app.listen(PORT, () => {
      console.log(`Server running at http://localhost:${PORT}/`)
    })
  } catch (err) {
    console.error('MongoDB connection error:', err)
    process.exit(1)
  }
}

start()
