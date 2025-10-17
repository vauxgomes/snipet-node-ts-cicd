import { Router } from 'express'
const routes = Router()

// Controlers
import FriendController from './controllers/friend.controller.js'

// System
routes.get('/', (req, res) => {
  return res.json({ message: 'Server is running! 🚀' })
})

// Friends
routes.get('/friends', FriendController.index)
routes.post('/friends', FriendController.create)

//
export default routes
