export interface Friend {
  id: number
  name: string
  age: number
}

export interface FriendCreateData {
  name: string
  age: number
}

export interface FriendUpdateData {
  name?: string
  age?: number
}
