#!/usr/bin/env node
/**
 * Calculadora CLI
 *
 * Operações suportadas:
 *   addition        - adição          (a + b)
 *   subtraction     - subtração       (a - b)
 *   multiplication  - multiplicação   (a * b)
 *   division        - divisão         (a / b), com erro para divisão por zero
 *
 * Uso: node src/calculator.js <operação> <número1> <número2>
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
};

function main(args) {
  const [op, rawA, rawB] = args;

  if (!op || rawA === undefined || rawB === undefined || !operations[op]) {
    console.error(
      'Uso: node src/calculator.js <addition|subtraction|multiplication|division> <número1> <número2>'
    );
    process.exit(1);
  }

  const a = Number(rawA);
  const b = Number(rawB);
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

module.exports = { operations, main };
