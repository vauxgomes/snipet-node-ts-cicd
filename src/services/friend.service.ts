import db from '../database/connection.js'
import { Friend, FriendCreateData } from '../types/Friend.js'

class FriendService {
  private tableName = 'friends'

  /**
   * Lists my friends
   * @returns {Promise<Friend[]>}
   */
  async listAll(): Promise<Friend[]> {
    const friends = await db(this.tableName).select('*')
    return friends as Friend[]
  }

  /**
   * Creants a new friend
   * @param data
   * @returns {Promise<number[]>}
   */
  async create(data: FriendCreateData): Promise<number[]> {
    const [id] = await db(this.tableName).insert(data).returning('id')
    return id
  }
}

export default new FriendService()
