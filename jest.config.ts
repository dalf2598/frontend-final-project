import type { Config } from '@jest/types';

export default async (): Promise<Config.InitialOptions> => {
    return {
        transform: {
            '^.+\\.tsx?$': 'ts-jest',
        },
        testEnvironment: 'jest-environment-jsdom',
        setupFiles: ['<rootDir>/jest.setup.ts'],
        moduleFileExtensions: ['ts', 'tsx', 'js', 'jsx'],
        testPathIgnorePatterns: ['/node_modules/', '\\.types\\.ts$', '/Constants\\.ts$'],
        collectCoverage: true,
        coverageReporters: ['lcov', 'text', 'text-summary', 'html']
    };
};
