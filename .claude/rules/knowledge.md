---
paths:
  - ".design-engineering/knowledge/**"
  - ".design-engineering/recipes/**"
---
# Rules for the knowledge library and recipes

- Follow `.design-engineering/knowledge/_WRITING_BRIEF.md`: frontmatter (`title`, `id`, `load_when`, `rubric`, `sources`) and the section order. Every line must change a decision or a judgement.
- **Browser-support and licence claims cite a source.** Mark anything unverified as UNVERIFIED.
- **Register new files** in `knowledge/INDEX.md` or `recipes/INDEX.md`.
- Every recipe ships an offline `demo.html` that renders with zero console errors, plus a reduced-motion path. The test suite renders every demo.
