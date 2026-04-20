import mri from 'mri';

export function parseCli(argv) {
  const args = mri(argv.slice(2), {
    alias: {
      s: 'style',
      f: 'format',
      w: 'width',
      o: 'output',
    },
    boolean: ['no-color', 'no-open', 'no-rates', 'list-styles', 'redact'],
    string:  ['style', 'format', 'seed', 'edition', 'output'],
    default: {
      style:  'atelier',
      format: 'html',
    },
  });

  return {
    style:           args.style,
    format:          args.format,
    seed:            args.seed !== undefined ? Number(args.seed) : undefined,
    noColor:         args['no-color'],
    noOpen:          args['no-open'],
    width:           args.width  ? Number(args.width) : undefined,
    output:          args.output || undefined,
    editionOverride: args.edition,
    listStyles:      args['list-styles'],
    noRates:         args['no-rates'],
    redact:          args['redact'],
  };
}

export const AVAILABLE_STYLES = [
  { name: 'atelier',   desc: 'Japanese disciplined-template tradition' },
  { name: 'monaco',    desc: 'Italian dramatic tradition' },
  { name: 'fjord',     desc: 'Swedish minimal tradition' },
  { name: 'palazzo',   desc: 'Classical engineering art-catalogue tradition' },
  { name: 'belgravia', desc: 'British heritage tradition' },
];
