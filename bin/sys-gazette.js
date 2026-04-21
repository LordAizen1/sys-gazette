#!/usr/bin/env node
import { parseCli, AVAILABLE_STYLES } from '../src/cli.js';
import { run } from '../src/index.js';

const opts = parseCli(process.argv);

if (opts.listStyles) {
  console.log('\nAvailable styles:\n');
  AVAILABLE_STYLES.forEach(s => console.log(`  ${s.name.padEnd(12)} ${s.desc}`));
  console.log('');
  process.exit(0);
}

const frames = ['⠋', '⠙', '⠹', '⠸', '⠼', '⠴', '⠦', '⠧', '⠇', '⠏'];
let frameIdx = 0;
let spinner;

if (process.stdout.isTTY) {
  spinner = setInterval(() => {
    process.stdout.write(`\r${frames[frameIdx++ % frames.length]}  collecting`);
  }, 80);
}

function stopSpinner() {
  if (spinner) {
    clearInterval(spinner);
    process.stdout.write('\r\x1b[K');
  }
}

run(opts)
  .then(result => {
    stopSpinner();
    if (result.type === 'terminal') {
      process.stdout.write(result.content + '\n');
    }
  })
  .catch(err => {
    stopSpinner();
    console.error(err.message);
    process.exit(1);
  });
