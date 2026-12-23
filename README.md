# An Unverifiable World

A book on judging and acting when nothing can prove you right. Will this used car break
down next year? Does a better score mean better work? Can this person be trusted? Most
things that matter have to be decided before they can be verified, and some can never be.

The book starts from one idea: to verify something is to hold evidence that is much cheaper
to check than to produce, and that gives the same result whoever checks it. It then asks why
such evidence is so often missing, and what to do first for each reason. The examples come
from navigation, mathematics, accounting, elections, aviation, science and artificial
intelligence, and need no special knowledge.

Published at https://changkun.de/unverifiable-world/. The Chinese edition is the original.

## Structure

A preface and seventeen chapters in five parts, with two appendices that can be skipped.

| Part | Chapters |
|---|---|
| Verification and evidence | 1 What counts as verified, 2 Why the evidence is missing |
| Changing the question | 3 Guarantees with a range, 4 Equivalent questions, 5 Stand-in measures, 6 Making things checkable |
| Judging from partial evidence | 7 Sampling, 8 Other people's judgment, 9 Trust and guarantees, 10 Probability |
| Preparing for error | 11 Limiting loss, 12 Keeping records |
| Using the methods together | 13 Science, 14 Checks that people learn to pass, 15 Writing faster than checking, 16 Where this book may be wrong, 17 Deciding |
| Appendices | A Limits set by mathematics, B When many judges are reliable |

## Working on the book

Node.js 24.2 or later, and [bookkit](https://github.com/changkun/bookkit), the engine that
builds the site, checked out beside this repository (`../bookkit`, at the commit
`book.config.ts` names, with `npm ci` run in it).

```bash
npm install
make dev      # http://localhost:4400, rebuilds on change
make build    # strict build into _site/
make deploy   # build from the last commit, check in a browser, publish
```

## Layout

- `zh/`, `en/`: the text of each edition, one Markdown file per chapter at the same path in
  both, ordered by `book.yml`. A change to one belongs in the other in the same commit.
- `refs/`: the works cited, one BibTeX file per part. The fields
  `about` and `about-en` are the note shown under a reference. `en.bib` repeats, under
  `<key>-en`, the entries that name an author or publisher in Chinese.
- `src/figures/`: the figures, one TypeScript module each, rendered to SVG at build time.
  `src/sim/` holds the arithmetic behind them, tested in `test/`.
- `src/cover.ts`, `src/styles/`, `src/hooks.ts`: the cover, the styles this book adds, and
  the points where the build calls into the book, including the addresses of the first
  edition's chapters and the book's own address, which opens the edition in the
  reader's language.
- `tools/`: `check_text.py` (wording and leftovers the build does not catch) and
  `lastline.ts` (no wrapped block ends in a line of one character).

## License

[CC BY-NC-ND 4.0](LICENSE).
