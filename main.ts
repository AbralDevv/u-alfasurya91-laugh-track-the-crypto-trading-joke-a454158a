import { mkdirSync, writeFileSync } from 'node:fs';

const line: string =
  'I paid my CPA $400 to reconcile 1,482 crypto trades across four exchanges; he circled -$6,800 in red and asked, "Remind me which part is passive income?"';

mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', line, 'utf8');
