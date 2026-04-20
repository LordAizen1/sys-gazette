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

run(opts)
  .then(result => {
    if (result.type === 'terminal') {
      process.stdout.write(result.content + '\n');
    } else {
      console.log(`  → ${result.path}`);
    }
  })
  .catch(err => {
    console.error(err.message);
    process.exit(1);
  });
