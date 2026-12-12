# Amer Karim — Transition Elements

The ions of the first transition series: the electron configuration, the oxidation states the exam asks for, the
colour each ion gives in water, the unpaired electrons behind its magnetism, and the two sentences that explain
why the series is coloured and why it catalyses reactions. Written for the transition elements chapter of the
Thanawiya chemistry course.

Live page: <https://amerkarim2.github.io/Amer-Karim-Transition-Elements/>

Repo: <https://github.com/amerkarim2/Amer-Karim-Transition-Elements>

Every number on the page comes from `lib.js`, the same file the test suite runs, so the page and the tests
cannot drift apart.

## What it does

- **One ion.** Type a symbol and the page gives its configuration in subshell notation, how many d electrons it
  has, its oxidation states, its colour in water, how many electrons are unpaired, whether that makes it
  paramagnetic or diamagnetic, and a line about what makes that ion worth remembering.
- **The whole series** as a table, ordered by d electrons, so the pattern is visible: the colours appear once d is
  partly filled and vanish again when it is empty or full.
- **The ions of one colour**, which is how the question is usually asked backwards: which ions are green, which
  are colourless.
- **The reasons**, in the words an answer needs: partly filled d orbitals for colour, unpaired electrons for
  magnetism, easy changes of oxidation state for catalysis, and empty or full d orbitals for the colourless ions.

## The rule the library follows

Unpaired electrons come from Hund's rule, not from a table of memorised numbers: the five d orbitals fill singly
first and then pair, so d³ gives three unpaired, d⁵ gives five, d⁶ gives four and d⁹ gives one. The suite checks
every ion in the table against that rule, so a typo in the data cannot pass.

Two entries are worth their own note, and both are in the data rather than in the code: Cu⁺ is colourless because
its d subshell is full, and Zn²⁺ is not really a transition ion at all for the same reason, which is exactly the
distinction the chapter makes.

## Tests

```bash
npm test
```

Eight groups, no dependencies:

1. the whole series is there and consistent: no duplicates, every element inside the first series, every field
   filled, and every unpaired count matching Hund's rule
2. an ion on its own, with iron two and iron three checked against each other
3. the symbols accepted in either case and with spaces, and copper one against copper two
4. unpaired electrons following Hund's rule from d⁰ to d¹⁰
5. the magnetism that follows from the unpaired count
6. the ions of one colour, including pale green counting as green and the colourless group
7. the four reasons, in words
8. what the tool refuses, the library in a bare context with no module, the page wired to the functions it calls,
   and the check that the page works its defaults out on load

CI runs the suite on Node 18, 20 and 22, syntax-checks the library, and checks that the page still loads
`lib.js` and still calls the library.

## Files

- `lib.js` — the twelve ions, Hund's rule, the colour search and the reasons. No DOM, usable from Node.
- `index.html` — the page. Arabic right to left, with every symbol and number in its own left-to-right span.
- `test/transition.test.mjs` — the suite.

## Licence

MIT, Amer Karim, 2026.