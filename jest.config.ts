import type { Config } from "jest";
import nextjest from "next/jest";

const createJestConfig = nextjest({
  dir: "./",
});

const config: Config = {
  coverageProvider: "v8",
  testEnvironment: "jsdom",
  setupFilesAfterEnv: ["<rootDir>/jest.setup.ts"],
  moduleNameMapper: {
    "^@/components/(.*)$": "<rootDir>/src/components/$1",
    "^@/pages/(.*)$": "<rootDir>/src/pages/$1",
    "^@/services/(.*)$": "<rootDir>/src/services/$1",
    "^@/hooks/(.*)$": "<rootDir>/src/hooks/$1",
  },
};

export default createJestConfig(config);