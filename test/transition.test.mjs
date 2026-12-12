import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import T from '../lib.js';

const page = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const libSource = readFileSync(new URL('../lib.js', import.meta.url), 'utf8');

test('the whole series is there and consistent', () => {
  const list = T.all();
  assert.equal(list.length, 12);
  const seen = new Set();
  for (const item of list) {
    const a = T.ion(item.symbol);
    assert.ok(!seen.has(a.symbol), `${a.symbol} appears twice`);
    seen.add(a.symbol);
    assert.ok(a.z >= 21 && a.z <= 30, `${a.symbol} is outside the first series`);
    assert.ok(a.d >= 0 && a.d <= 10);
    assert.ok(a.states.length >= 1);
    assert.ok(a.colour.length > 2);
    assert.ok(a.note.length > 10);
    assert.equal(a.unpaired, a.d <= 5 ? a.d : 10 - a.d, `${a.symbol} has the wrong unpaired count`);
  }
});

test('an ion on its own', () => {
  const fe = T.ion('Fe2+');
  assert.equal(fe.config, '[Ar] 3d6');
  assert.equal(fe.d, 6);
  assert.equal(fe.unpaired, 4);
  assert.equal(fe.colour, 'أخضر باهت');
  assert.match(fe.magnetic, /بارامغناطيسي/);
  assert.deepEqual(fe.states, ['+2', '+3']);
  const fe3 = T.ion('Fe3+');
  assert.equal(fe3.d, 5);
  assert.equal(fe3.unpaired, 5);
});

test('the symbols are accepted in either case, and by name is not enough', () => {
  assert.equal(T.ion('zn2+').symbol, 'Zn2+');
  assert.equal(T.ion(' CU2+ ').symbol, 'Cu2+');
  assert.equal(T.ion('Cu+').d, 10);
  assert.equal(T.ion('Cu+').colour, 'عديم اللون');
});

test('unpaired electrons follow Hund rule', () => {
  assert.equal(T.unpairedElectrons(0), 0);
  assert.equal(T.unpairedElectrons(3), 3);
  assert.equal(T.unpairedElectrons(5), 5);
  assert.equal(T.unpairedElectrons(6), 4);
  assert.equal(T.unpairedElectrons(9), 1);
  assert.equal(T.unpairedElectrons(10), 0);
});

test('the magnetism from the unpaired count', () => {
  assert.match(T.magneticBehaviour(0), /دايامغناطيسي/);
  assert.match(T.magneticBehaviour(1), /بارامغناطيسي/);
  assert.match(T.magneticBehaviour(5), /بارامغناطيسي/);
  assert.equal(T.ion('Zn2+').unpaired, 0);
  assert.match(T.ion('Zn2+').magnetic, /دايامغناطيسي/);
});

test('the ions of one colour', () => {
  const green = T.byColour('أخضر');
  assert.ok(green.includes('V3+') && green.includes('Cr3+') && green.includes('Ni2+'));
  assert.ok(green.includes('Fe2+'), 'the pale green of iron two counts as green');
  const colourless = T.byColour('عديم');
  assert.ok(colourless.includes('Sc3+') && colourless.includes('Zn2+') && colourless.includes('Cu+'));
  assert.deepEqual(T.byColour('أزرق'), ['Cu2+']);
});

test('the two reasons, in words', () => {
  const w = T.why();
  assert.match(w.coloured, /غير ممتلئة/);
  assert.match(w.colourless, /فاضية أو ممتلئة/);
  assert.match(w.magnetic, /منفردة/);
  assert.match(w.catalysts, /حالات تأكسد/);
});

test('what the tool refuses, and the page wired to the library', () => {
  assert.throws(() => T.ion(''), /اكتب رمز الأيون/);
  assert.throws(() => T.ion('Xx9+'), /أيون غير معروف/);
  assert.throws(() => T.unpairedElectrons(11), /بين صفر و10/);
  assert.throws(() => T.unpairedElectrons('abc'), /لازم يكون رقم/);
  assert.throws(() => T.magneticBehaviour(6), /بين صفر و5/);
  assert.throws(() => T.byColour(''), /اكتب اللون/);
  assert.throws(() => T.byColour('ذهبي'), /مفيش أيون/);

  const sandbox = {};
  vm.runInNewContext(libSource, sandbox);
  assert.ok(sandbox.TransitionElements, 'the global was not defined in a bare context');
  assert.equal(sandbox.TransitionElements.ion('Fe2+').unpaired, 4);

  assert.match(page, /src="lib\.js"/);
  assert.match(page, /Amer Karim/);
  assert.match(page, /window\.TransitionElements/);
  assert.match(page, /class="ltr"/);
  assert.match(page, /unicode-bidi/);
  assert.match(page, /dir="rtl"/);
  const used = new Set();
  for (const m of page.matchAll(/\bT\.([A-Za-z]+)\(/g)) used.add(m[1]);
  assert.ok(used.size >= 4, 'the page barely calls the library');
  for (const name of used) {
    assert.equal(typeof T[name], 'function', `the page calls T.${name} and the library has no such function`);
  }
  for (const id of ['ionout', 'tableout', 'colourout', 'whyout']) {
    assert.match(page, new RegExp('id="' + id + '"'), `the page has no ${id} box`);
  }
  // the page works its defaults out on load
  assert.match(page, /runIon\(\);\s*\n\s*runTable\(\);\s*\n\s*runColour\(\);\s*\n\s*runWhy\(\);/);
});