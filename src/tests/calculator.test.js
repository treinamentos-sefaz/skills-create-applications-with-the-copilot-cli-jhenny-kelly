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
  test('resto da divisão', () => expect(operations.modulo(10, 3)).toBe(1));
  test('dividendo negativo', () => expect(operations.modulo(-10, 3)).toBe(-1));
  test('resto decimal', () => expect(operations.modulo(5.5, 2)).toBe(1.5));
  test('divisor zero lança erro', () => {
    expect(() => operations.modulo(0, 0)).toThrow('módulo por zero');
    expect(() => operations.modulo(5, -0)).toThrow('módulo por zero');
  });
});

describe('power', () => {
  test('potência inteira', () => expect(operations.power(2, 3)).toBe(8));
  test('expoente negativo', () => expect(operations.power(2, -2)).toBe(0.25));
  test('expoente fracionário', () => expect(operations.power(9, 0.5)).toBe(3));
  test('resultado não real ou infinito lança erro', () => {
    expect(() => operations.power(-1, 0.5)).toThrow('potência');
    expect(() => operations.power(0, -1)).toThrow('potência');
    expect(() => operations.power(10, 1000)).toThrow('potência');
  });
});

describe('squareRoot', () => {
  test('raiz quadrada', () => expect(operations.squareRoot(9)).toBe(3));
  test('raiz de zero', () => expect(operations.squareRoot(0)).toBe(0));
  test('raiz decimal', () => expect(operations.squareRoot(0.25)).toBe(0.5));
  test('número negativo lança erro', () => {
    expect(() => operations.squareRoot(-1)).toThrow('raiz quadrada de número negativo');
  });
});

describe('CLI', () => {
  test.each([
    [['addition', '2', '3'], '5'],
    [['subtraction', '10', '4'], '6'],
    [['multiplication', '45', '2'], '90'],
    [['division', '20', '5'], '4'],
    [['modulo', '10', '3'], '1'],
    [['power', '2', '3'], '8'],
    [['squareRoot', '9'], '3'],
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

  test.each([
    [['modulo', '1', '0'], 'módulo por zero'],
    [['power', '-1', '0.5'], 'potência'],
    [['power', '0', '-1'], 'potência'],
    [['squareRoot', '-1'], 'raiz quadrada de número negativo'],
  ])('%j retorna erro e código 1', (args, message) => {
    const r = run(...args);
    expect(r.status).toBe(1);
    expect(r.stderr).toContain(message);
  });

  test('operação inválida', () => {
    const r = run('pow', '2', '3');
    expect(r.status).toBe(1);
    expect(r.stderr).toContain('Uso:');
  });

  test('argumentos ausentes', () => {
    expect(run('addition', '2').status).toBe(1);
    expect(run('modulo', '2').status).toBe(1);
    expect(run('power', '2').status).toBe(1);
    expect(run('squareRoot').status).toBe(1);
  });

  test('operando não numérico', () => {
    const r = run('addition', 'a', '3');
    expect(r.status).toBe(1);
    expect(r.stderr).toContain('números válidos');
    expect(run('squareRoot', 'a').stderr).toContain('números válidos');
  });
});
