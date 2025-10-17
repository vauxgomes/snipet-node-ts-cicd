// jest.config.cjs

const config = {
  // Use swc-jest for fast TS/JS compilation
  transform: {
    '^.+\\.(t|j)sx?$': ['@swc/jest', {}]
  },

  // Indicates which file extensions Jest should look for
  moduleFileExtensions: ['js', 'json', 'ts'],

  // The root directory that Jest should scan for tests and modules
  rootDir: '.',

  // The test environment
  testEnvironment: 'node',

  // Pattern to detect test files: explicitly includes the 'tests' folder
  testRegex: '(/tests/.*|(\\.|/)(test|spec))\\.[jt]s?$',

  // Ignores the dist folder when running tests
  modulePathIgnorePatterns: ['<rootDir>/dist/'],

  // FIX: Maps relative imports ending in .js to the file without the extension,
  // allowing Jest to find the .ts source file.
  moduleNameMapper: {
    '^(\\.\\.?\\/.*)\\.js$': '$1'
  }
}

// Use the CommonJS export syntax
module.exports = config
