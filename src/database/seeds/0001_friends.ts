import { Knex } from 'knex'

export async function seed(knex: Knex): Promise<void> {
  console.log('SEED: FRIENDS')

  await knex('friends').del()

  await knex('friends').insert([
    { name: 'Friend 1', age: '20' },
    { name: 'Friend 2', age: '21' },
    { name: 'Friend 3', age: '22' }
  ])
}
