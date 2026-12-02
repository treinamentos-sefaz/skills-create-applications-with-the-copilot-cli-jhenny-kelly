const path = require('path');
const { spawnSync } = require('child_process');
const { operations } = require('../calculator');

const CLI = path.join(__dirname, '..', 'calculator.js');
const run = (...args) => spawnSync('node', [CLI, ...args], { encoding: 'utf8' });

describe('addition', () => {
  test('2 + 3 = 5', () => expect(operations.add(2, 3)).toBe(5));
  test('números negativos', () => expect(operations.add(-2, -3)).toBe(-5));
  test('com zero', () => expect(operations.add(7, 0)).toBe(7));
  test('decimais', () => expect(operations.add(0.5, 0.25)).toBeCloseTo(0.75));
});

describe('subtraction', () => {
  test('10 - 4 = 6', () => expect(operations.subtract(10, 4)).toBe(6));
  test('resultado negativo', () => expect(operations.subtract(4, 10)).toBe(-6));
  test('com zero', () => expect(operations.subtract(5, 0)).toBe(5));
  test('decimais', () => expect(operations.subtract(1.5, 0.5)).toBeCloseTo(1));
});

describe('multiplication', () => {
  test('45 * 2 = 90', () => expect(operations.multiply(45, 2)).toBe(90));
  test('por zero', () => expect(operations.multiply(9, 0)).toBe(0));
  test('sinais diferentes', () => expect(operations.multiply(-3, 4)).toBe(-12));
  test('dois negativos', () => expect(operations.multiply(-3, -4)).toBe(12));
  test('decimais', () => expect(operations.multiply(0.5, 4)).toBeCloseTo(2));
});

describe('division', () => {
  test('20 / 5 = 4', () => expect(operations.divide(20, 5)).toBe(4));
  test('resultado decimal', () => expect(operations.divide(1, 4)).toBe(0.25));
  test('negativos', () => expect(operations.divide(-10, 2)).toBe(-5));
  test('zero dividido por número', () => expect(operations.divide(0, 5)).toBe(0));
  test('divisão por zero lança erro', () => {
    expect(() => operations.divide(5, 0)).toThrow('divisão por zero');
  });
  test('0 / 0 lança erro', () => {
    expect(() => operations.divide(0, 0)).toThrow('divisão por zero');
  });
});

describe('CLI', () => {
  test.each([
    [['add', '2', '3'], '5'],
    [['subtract', '10', '4'], '6'],
    [['multiply', '45', '2'], '90'],
    [['divide', '20', '5'], '4'],
  ])('%j imprime %s', (args, expected) => {
    const r = run(...args);
    expect(r.status).toBe(0);
    expect(r.stdout.trim()).toBe(expected);
  });

  test('divisão por zero retorna erro e código 1', () => {
    const r = run('divide', '1', '0');
    expect(r.status).toBe(1);
    expect(r.stderr).toContain('divisão por zero');
  });

  test('operação inválida', () => {
    const r = run('pow', '2', '3');
    expect(r.status).toBe(1);
    expect(r.stderr).toContain('Uso:');
  });

  test('argumentos ausentes', () => {
    expect(run('add', '2').status).toBe(1);
  });

  test('operando não numérico', () => {
    const r = run('add', 'a', '3');
    expect(r.status).toBe(1);
    expect(r.stderr).toContain('números válidos');
  });
});
