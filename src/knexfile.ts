import type { Knex } from 'knex'
import path from 'path'
import { fileURLToPath } from 'url'

// Function to get the root directory of the project (because __dirname is not available in ES modules)
function getRootDir() {
  const __filename = fileURLToPath(import.meta.url)
  const __dirname = path.dirname(__filename)

  return path.resolve(__dirname, '..')
}

// Define the root directory of the project
const rootDir = getRootDir()

const config: { [key: string]: Knex.Config } = {
  development: {
    client: 'sqlite3',
    connection: {
      filename: path.resolve(rootDir, 'src', 'database', 'dev.sqlite3')
    },
    useNullAsDefault: true,
    migrations: {
      directory: path.resolve(rootDir, 'src', 'database', 'migrations'),
      extension: 'ts'
    },
    seeds: {
      directory: path.resolve(rootDir, 'src', 'database', 'seeds'),
      extension: 'ts'
    }
  }
}

export default config
