import knex, { Knex } from 'knex'
import knexConfig from '../knexfile.js'

const developmentConfig = knexConfig.development as Knex.Config
const db = knex(developmentConfig)

export default db
