// Block IR — the contract between styles and renderers.
// Every style emits Block[], every renderer consumes Block[].

export const B = {
  masthead:     (o) => ({ kind: 'masthead',     ...o }),
  kicker:       (o) => ({ kind: 'kicker',       ...o }),
  headline:     (o) => ({ kind: 'headline',     ...o }),
  dek:          (o) => ({ kind: 'dek',          ...o }),
  lede:         (o) => ({ kind: 'lede',         ...o }),
  paragraph:    (o) => ({ kind: 'paragraph',    ...o }),
  spec:         (o) => ({ kind: 'spec',         ...o }),
  specBlock:    (o) => ({ kind: 'spec-block',   ...o }),
  pullQuote:    (o) => ({ kind: 'pull-quote',   ...o }),
  callout:      (o) => ({ kind: 'callout',      ...o }),
  swatchGrid:   (o) => ({ kind: 'swatch-grid',  ...o }),
  badge:        (o) => ({ kind: 'badge',        ...o }),
  rule:         (o) => ({ kind: 'rule',         ...o }),
  space:        (o) => ({ kind: 'space',        ...o }),
  footer:       (o) => ({ kind: 'footer',       ...o }),
  colophon:     (o) => ({ kind: 'colophon',     ...o }),
  heroSvg:      (o) => ({ kind: 'hero-svg',     ...o }),
  designerSpec: (o) => ({ kind: 'designer-spec',...o }), // belgravia only
  sectionStart: (o) => ({ kind: 'section-start', columns: o?.columns ?? 2 }),
};
