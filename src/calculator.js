#!/usr/bin/env node
/**
 * Calculadora CLI
 *
 * Operações suportadas:
 *   addition        - adição          (a + b)
 *   subtraction     - subtração       (a - b)
 *   multiplication  - multiplicação   (a * b)
 *   division        - divisão         (a / b), com erro para divisão por zero
 *   modulo          - resto da divisão (a % b), com erro para divisão por zero
 *   power           - potência        (a ^ b)
 *   squareRoot      - raiz quadrada   (a), com erro para números negativos
 *
 * Uso: node src/calculator.js <operação> <número1> [número2]
 * O segundo número é obrigatório, exceto para squareRoot.
 * Ex.: node src/calculator.js addition 2 3
 */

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
  modulo: (a, b) => {
    if (b === 0) {
      throw new Error('Erro: módulo por zero não é permitido.');
    }
    return a % b;
  },
  power: (a, b) => {
    const result = a ** b;
    if (!Number.isFinite(result)) {
      throw new Error('Erro: resultado da potência não é um número finito real.');
    }
    return result;
  },
  squareRoot: (a) => {
    if (a < 0) {
      throw new Error('Erro: raiz quadrada de número negativo não é permitida.');
    }
    return Math.sqrt(a);
  },
};

function main(args) {
  const [op, rawA, rawB] = args;

  if (!op || rawA === undefined || (op !== 'squareRoot' && rawB === undefined) || !operations[op]) {
    console.error(
      'Uso: node src/calculator.js <addition|subtraction|multiplication|division|modulo|power|squareRoot> <número1> [número2]'
    );
    process.exit(1);
  }

  const a = Number(rawA);
  const b = Number(rawB);
  if (Number.isNaN(a) || (rawB !== undefined && Number.isNaN(b))) {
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

module.exports = { operations, main };
