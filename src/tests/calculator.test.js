const path = require('path');
const { spawnSync } = require('child_process');
const { operations } = require('../calculator');

const CLI = path.join(__dirname, '..', 'calculator.js');
const run = (...args) => spawnSync('node', [CLI, ...args], { encoding: 'utf8' });

describe('addition', () => {
  test('2 + 3 = 5', () => expect(operations.addition(2, 3)).toBe(5));
  test('números negativos', () => expect(operations.addition(-2, -3)).toBe(-5));
  test('com zero', () => expect(operations.addition(7, 0)).toBe(7));
  test('decimais', () => expect(operations.addition(0.5, 0.25)).toBeCloseTo(0.75));
});

describe('subtraction', () => {
  test('10 - 4 = 6', () => expect(operations.subtraction(10, 4)).toBe(6));
  test('resultado negativo', () => expect(operations.subtraction(4, 10)).toBe(-6));
  test('com zero', () => expect(operations.subtraction(5, 0)).toBe(5));
  test('decimais', () => expect(operations.subtraction(1.5, 0.5)).toBeCloseTo(1));
});

describe('multiplication', () => {
  test('45 * 2 = 90', () => expect(operations.multiplication(45, 2)).toBe(90));
  test('por zero', () => expect(operations.multiplication(9, 0)).toBe(0));
  test('sinais diferentes', () => expect(operations.multiplication(-3, 4)).toBe(-12));
  test('dois negativos', () => expect(operations.multiplication(-3, -4)).toBe(12));
  test('decimais', () => expect(operations.multiplication(0.5, 4)).toBeCloseTo(2));
});

describe('division', () => {
  test('20 / 5 = 4', () => expect(operations.division(20, 5)).toBe(4));
  test('resultado decimal', () => expect(operations.division(1, 4)).toBe(0.25));
  test('negativos', () => expect(operations.division(-10, 2)).toBe(-5));
  test('zero dividido por número', () => expect(operations.division(0, 5)).toBe(0));
  test('divisão por zero lança erro', () => {
    expect(() => operations.division(5, 0)).toThrow('divisão por zero');
  });
  test('0 / 0 lança erro', () => {
    expect(() => operations.division(0, 0)).toThrow('divisão por zero');
  });
});

describe('modulo', () => {
  test.each([
    [10, 3, 1],
    [10, 5, 0],
    [-10, 3, -1],
    [10, -3, 1],
    [5.5, 2, 1.5],
    [0, 3, 0],
  ])('%s %% %s = %s', (a, b, expected) => {
    expect(operations.modulo(a, b)).toBe(expected);
  });

  test.each([0, -0])('módulo por %s lança erro', (b) => {
    expect(() => operations.modulo(5, b)).toThrow('módulo por zero');
  });
});

describe('exponentiation', () => {
  test.each([
    [2, 3, 8],
    [2, 0, 1],
    [2, -2, 0.25],
    [-2, 3, -8],
    [9, 0.5, 3],
    [0, 2, 0],
    [0, 0, 1],
  ])('%s ** %s = %s', (a, b, expected) => {
    expect(operations.exponentiation(a, b)).toBe(expected);
  });

  test.each([
    [-1, 0.5],
    [0, -1],
    [10, 1000],
  ])('rejeita resultado não real ou infinito para %s ** %s', (a, b) => {
    expect(() => operations.exponentiation(a, b)).toThrow('número real finito');
  });
});

describe('squareRoot', () => {
  test.each([[9, 3], [0, 0], [0.25, 0.5], [2, Math.SQRT2]])(
    'raiz de %s = %s',
    (a, expected) => expect(operations.squareRoot(a)).toBeCloseTo(expected)
  );

  test('raiz de número negativo lança erro', () => {
    expect(() => operations.squareRoot(-1)).toThrow('número negativo');
  });
});

describe('CLI', () => {
  test.each([
    [['addition', '2', '3'], '5'],
    [['subtraction', '10', '4'], '6'],
    [['multiplication', '45', '2'], '90'],
    [['division', '20', '5'], '4'],
    [['modulo', '10', '3'], '1'],
    [['exponentiation', '2', '3'], '8'],
    [['squareRoot', '9'], '3'],
    [['squareRoot', '0'], '0'],
  ])('%j imprime %s', (args, expected) => {
    const r = run(...args);
    expect(r.status).toBe(0);
    expect(r.stdout.trim()).toBe(expected);
  });

  test('divisão por zero retorna erro e código 1', () => {
    const r = run('division', '1', '0');
    expect(r.status).toBe(1);
    expect(r.stderr).toContain('divisão por zero');
  });

  test('operação inválida', () => {
    const r = run('pow', '2', '3');
    expect(r.status).toBe(1);
    expect(r.stderr).toContain('Uso:');
  });

  test('argumentos ausentes', () => {
    expect(run('addition', '2').status).toBe(1);
  });

  test('operando não numérico', () => {
    const r = run('addition', 'a', '3');
    expect(r.status).toBe(1);
    expect(r.stderr).toContain('números válidos');
  });

  test.each([
    [['modulo', '5', '0'], 'módulo por zero'],
    [['squareRoot', '-1'], 'número negativo'],
    [['exponentiation', '-1', '0.5'], 'número real finito'],
    [['exponentiation', '0', '-1'], 'número real finito'],
    [['exponentiation', '10', '1000'], 'número real finito'],
    [['squareRoot', 'abc'], 'números válidos'],
    [['squareRoot', 'Infinity'], 'números válidos'],
    [['modulo', '5', 'Infinity'], 'números válidos'],
    [['exponentiation', 'NaN', '2'], 'números válidos'],
    [['modulo', '5'], 'Uso:'],
    [['exponentiation', '2'], 'Uso:'],
    [['squareRoot'], 'Uso:'],
    [['toString', '2', '3'], 'Uso:'],
  ])('%j retorna erro e código 1', (args, message) => {
    const r = run(...args);
    expect(r.status).toBe(1);
    expect(r.stderr).toContain(message);
    expect(r.stdout).toBe('');
  });
});
