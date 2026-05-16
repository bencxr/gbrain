import { describe, test, expect } from 'bun:test';
import { operationsByName } from '../src/core/operations.ts';

describe('hello operation', () => {
  test('exists in operations registry', () => {
    expect(operationsByName['hello']).toBeDefined();
  });

  test('has correct CLI hints', () => {
    const op = operationsByName['hello'];
    expect(op.cliHints?.name).toBe('hello');
    expect(op.cliHints?.positional).toEqual(['name']);
  });

  test('name param is optional', () => {
    const op = operationsByName['hello'];
    expect(op.params.name).toBeDefined();
    expect(op.params.name.required).toBeFalsy();
  });

  test('is not a mutating operation', () => {
    const op = operationsByName['hello'];
    expect(op.mutating).toBeFalsy();
  });
});
