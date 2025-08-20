module.exports = {
  testEnvironment: "jsdom",
  transform: {
    "^.+\\.(js|jsx|ts|tsx)$": "babel-jest", // use babel for JSX/TSX
  },
  moduleNameMapper: {
    "^@/(.*)$": "<rootDir>/src/$1", // handle @ alias
  },
  setupFilesAfterEnv: ["@testing-library/jest-dom"],
};
