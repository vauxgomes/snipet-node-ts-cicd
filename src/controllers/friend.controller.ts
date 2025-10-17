import { Request, Response } from 'express'
import FriendService from '../services/friend.service.js'
import { FriendCreateData } from '../types/Friend.js'

class FriendController {
  // Index
  async index(req: Request, res: Response): Promise<Response> {
    try {
      const friends = await FriendService.listAll()
      return res.status(200).json(friends)
    } catch (error: any) {
      console.error('Error listing friends:', error.message)
      return res.status(500).json({ error: 'Failed to fetch friends.' })
    }
  }

  // Create
  async create(req: Request, res: Response): Promise<Response> {
    const { name, age }: FriendCreateData = req.body

    try {
      const [id] = await FriendService.create({ name, age })

      return res.status(201).json({
        data: { id: id, name, age },
        message: 'Friend created successfully!'
      })
    } catch (error: any) {
      console.error('Error creating friend:', error.message)
      return res.status(500).json({ error: 'Failed to create friend.' })
    }
  }
}

export default new FriendController()
