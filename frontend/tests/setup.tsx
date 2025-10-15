// tests/setup.tsx
import '@testing-library/jest-dom';
import { server } from '../src/mocks/server'; // <- Use relative path

beforeAll(() => server.listen());
afterEach(() => server.resetHandlers());
afterAll(() => server.close());