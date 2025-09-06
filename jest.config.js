module.exports = {
  transform: {
    '^.+\\.(js|jsx)$': 'babel-jest',
  },
  transformIgnorePatterns: [
  "node_modules/(?!(?:@mui/x-date-pickers)/)"
],
  testEnvironment: 'jsdom',
  setupFilesAfterEnv: ['<rootDir>/src/jest.setup.js'],
  moduleNameMapper: {
    '\\.(css|less|scss|sass)$': 'identity-obj-proxy',
    '\\.(jpg|jpeg|png|gif|eot|otf|webp|svg|ttf|woff|woff2|mp4|webm|wav|mp3|m4a|aac|oga)$': '<rootDir>/src/__mocks__/fileMock.js',
  },
  extensionsToTreatAsEsm: ['.js', '.jsx'],
  globals: {
    'ts-jest': {
      useESM: true,
    },
  },
};
module.exports = {
  // other Jest configs

  transformIgnorePatterns: [
    "/node_modules/(?!@mui/x-date-pickers/).+\\.js$",
  ],
};
