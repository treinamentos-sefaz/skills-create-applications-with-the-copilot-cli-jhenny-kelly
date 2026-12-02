#!/usr/bin/env node
/**
 * Calculadora CLI
 *
 * Operações suportadas:
 *   addition        - adição          (a + b)
 *   subtraction     - subtração       (a - b)
 *   multiplication  - multiplicação   (a * b)
 *   division        - divisão         (a / b), com erro para divisão por zero
 *   modulo          - módulo          (a % b), com erro para divisão por zero
 *   power           - potência        (base ** expoente)
 *   squareRoot      - raiz quadrada   (n), com erro para números negativos
 *
 * Uso: node src/calculator.js <operação> <número1> [número2]
 * Ex.: node src/calculator.js addition 2 3
 *      node src/calculator.js squareRoot 16
 */

function modulo(a, b) {
  if (b === 0) {
    throw new Error('Erro: módulo por zero não é permitido.');
  }
  return a % b;
}

function power(base, exponent) {
  return Math.pow(base, exponent);
}

function squareRoot(n) {
  if (n < 0) {
    throw new Error('Erro: não é possível calcular a raiz quadrada de número negativo.');
  }
  return Math.sqrt(n);
}

const operations = {
  addition: (a, b) => a + b,
  subtraction: (a, b) => a - b,
  multiplication: (a, b) => a * b,
  division: (a, b) => {
    if (b === 0) {
      throw new Error('Erro: divisão por zero não é permitida.');
    }
    return a / b;
  },
  modulo,
  power,
  squareRoot,
};

function main(args) {
  const [op, rawA, rawB] = args;

  const unary = op === 'squareRoot';
  if (!op || !operations[op] || rawA === undefined || (!unary && rawB === undefined)) {
    console.error(
      'Uso: node src/calculator.js <addition|subtraction|multiplication|division|modulo|power> <número1> <número2>\n' +
        '     node src/calculator.js squareRoot <número>'
    );
    process.exit(1);
  }

  const a = Number(rawA);
  const b = unary ? 0 : Number(rawB);
  if (Number.isNaN(a) || Number.isNaN(b)) {
    console.error('Erro: os operandos devem ser números válidos.');
    process.exit(1);
  }

  try {
    console.log(operations[op](a, b));
  } catch (err) {
    console.error(err.message);
    process.exit(1);
  }
}

if (require.main === module) {
  main(process.argv.slice(2));
}

module.exports = { operations, main, modulo, power, squareRoot };
