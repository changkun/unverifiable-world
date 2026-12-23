// The colours this book gives fixed jobs, the same in every figure.
import { C } from "bookkit/figures/lib/theme.ts";

export const R = {
  aim: C.c3,     // what one really wants to know or to reach
  measure: C.c2, // what is measured or checked in its place
  mark: C.c5,    // the reader's own setting, and what the sentence above the plot reports
  fail: C.bad,
  pass: C.good,
} as const;
