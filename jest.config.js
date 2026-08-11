module.exports = {
    testEnvironment: 'jsdom',
    testMatch: ['**/tests/unit/**/*.spec.js'],
    moduleFileExtensions: ['js', 'json'],
    moduleNameMapper: {
        '^@/(.*)$': '<rootDir>/src/$1'
    },
    transform: {
        '^.+\\.js$': 'babel-jest'
    },
    collectCoverageFrom: [
        'src/utils/**/*.js',
        'src/store/**/*.js',
        'src/mixins/**/*.js',
        'src/editor/request.js'
    ]
}
