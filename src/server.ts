import express, { Request, Response } from 'express'
import routes from './routes.js'

const app = express()
const PORT = process.env.PORT || 3333

// Config
app.use(express.json())
app.use(routes)

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`)
})
