#!/usr/bin/env node
/**
 * Calculadora CLI
 *
 * Operações suportadas:
 *   add       - adição          (a + b)
 *   subtract  - subtração       (a - b)
 *   multiply  - multiplicação   (a * b)
 *   divide    - divisão         (a / b), com erro para divisão por zero
 *
 * Uso: node src/calculator.js <operação> <número1> <número2>
 * Ex.: node src/calculator.js add 2 3
 */

const operations = {
  add: (a, b) => a + b,
  subtract: (a, b) => a - b,
  multiply: (a, b) => a * b,
  divide: (a, b) => {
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
      'Uso: node src/calculator.js <add|subtract|multiply|divide> <número1> <número2>'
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
