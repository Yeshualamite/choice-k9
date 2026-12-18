module.exports = {
  testEnvironment: 'jsdom',
  testMatch: ['**/tests/**/*.test.js'],
  setupFiles: ['<rootDir>/jest.setup.js'],
  collectCoverageFrom: [
    '**/*.html',
    'js/**/*.js',
    '!**/node_modules/**',
    '!**/tests/**'
  ],
  moduleFileExtensions: ['js', 'json', 'html'],
  verbose: true
};
