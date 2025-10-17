import { Knex } from 'knex'

export async function up(knex: Knex): Promise<void> {
  console.log('UP: CREATE_FRIENDS_TABLE')

  return knex.schema.createTable('friends', (table) => {
    table.increments('id').primary()

    table.string('name', 255).notNullable()
    table.integer('age').notNullable()

    table.timestamps(true, true)
  })
}

export async function down(knex: Knex): Promise<void> {
  console.log('DOWN: CREATE_FRIENDS_TABLE')
  return knex.schema.dropTableIfExists('friends')
}
