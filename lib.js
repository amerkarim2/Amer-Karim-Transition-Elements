// Amer Karim Transition Elements - the 3d ions of the transition series: their electron configuration, their
// common oxidation states, the colour they give in water, the unpaired electrons behind their magnetism, and
// why the series behaves the way it does (no DOM)
(function (root) {
  'use strict';

  function num(v, name) {
    var n = Number(v);
    if (!isFinite(n)) throw new Error(name + ' لازم يكون رقم');
    return n;
  }

  // d electrons, the configuration line, the oxidation states the exam asks for, the colour of the hydrated ion
  var IONS = [
    { symbol: 'Sc3+', name: 'سكانديوم ثلاثي', element: 'Sc', z: 21, d: 0, config: '[Ar] 3d0', states: ['+3'], colour: 'عديم اللون', note: 'مفيش إلكترونات في d، فمفيش انتقال إلكتروني ومفيش لون' },
    { symbol: 'Ti3+', name: 'تيتانيوم ثلاثي', element: 'Ti', z: 22, d: 1, config: '[Ar] 3d1', states: ['+3', '+4'], colour: 'بنفسجي', note: 'إلكترون d واحد يكفي لانتقال إلكتروني يعطي لوناً' },
    { symbol: 'V3+', name: 'فاناديوم ثلاثي', element: 'V', z: 23, d: 2, config: '[Ar] 3d2', states: ['+2', '+3', '+4', '+5'], colour: 'أخضر', note: 'أيونات الفاناديوم بتتغير ألوانها مع حالة التأكسد' },
    { symbol: 'Cr3+', name: 'كروم ثلاثي', element: 'Cr', z: 24, d: 3, config: '[Ar] 3d3', states: ['+3', '+6'], colour: 'أخضر', note: 'الكروم السداسي في ثاني كرومات لونه برتقالي وليس أخضر' },
    { symbol: 'Mn2+', name: 'منجنيز ثنائي', element: 'Mn', z: 25, d: 5, config: '[Ar] 3d5', states: ['+2', '+4', '+7'], colour: 'وردي باهت', note: 'خمسة إلكترونات منفردة، وده أعلى عدد ممكن في السلسلة' },
    { symbol: 'Fe2+', name: 'حديد ثنائي', element: 'Fe', z: 26, d: 6, config: '[Ar] 3d6', states: ['+2', '+3'], colour: 'أخضر باهت', note: 'الحديد الثنائي بيتأكسد للثلاثي في الهواء فيتغير اللون' },
    { symbol: 'Fe3+', name: 'حديد ثلاثي', element: 'Fe', z: 26, d: 5, config: '[Ar] 3d5', states: ['+2', '+3'], colour: 'أصفر بني', note: 'نفس عدد الإلكترونات المنفردة زي المنجنيز الثنائي' },
    { symbol: 'Co2+', name: 'كوبالت ثنائي', element: 'Co', z: 27, d: 7, config: '[Ar] 3d7', states: ['+2', '+3'], colour: 'وردي', note: 'الكوبالت الثلاثي عامل مؤكسد قوي' },
    { symbol: 'Ni2+', name: 'نيكل ثنائي', element: 'Ni', z: 28, d: 8, config: '[Ar] 3d8', states: ['+2'], colour: 'أخضر', note: 'النيكل الثنائي هو حالة التأكسد الشائعة' },
    { symbol: 'Cu2+', name: 'نحاس ثنائي', element: 'Cu', z: 29, d: 9, config: '[Ar] 3d9', states: ['+1', '+2'], colour: 'أزرق', note: 'إلكترون d واحد ناقص عن الامتلاء، ولذلك لونه أزرق واضح' },
    { symbol: 'Cu+', name: 'نحاس أحادي', element: 'Cu', z: 29, d: 10, config: '[Ar] 3d10', states: ['+1', '+2'], colour: 'عديم اللون', note: 'd ممتلئة، فمفيش انتقال إلكتروني ومفيش لون' },
    { symbol: 'Zn2+', name: 'زنك ثنائي', element: 'Zn', z: 30, d: 10, config: '[Ar] 3d10', states: ['+2'], colour: 'عديم اللون', note: 'الزنك مش عنصر انتقالي حقيقي: d ممتلئة في الذرة وفي أيونها' }
  ];

  function all() {
    var out = [], i;
    for (i = 0; i < IONS.length; i++) out.push(IONS[i]);
    return out;
  }

  function ion(symbol) {
    var key = String(symbol === null || symbol === undefined ? '' : symbol).trim();
    if (!key) throw new Error('اكتب رمز الأيون');
    var i;
    for (i = 0; i < IONS.length; i++) {
      if (IONS[i].symbol.toLowerCase() === key.toLowerCase()) {
        return {
          symbol: IONS[i].symbol,
          name: IONS[i].name,
          element: IONS[i].element,
          z: IONS[i].z,
          d: IONS[i].d,
          config: IONS[i].config,
          states: IONS[i].states.slice(),
          colour: IONS[i].colour,
          unpaired: unpairedElectrons(IONS[i].d),
          magnetic: magneticBehaviour(unpairedElectrons(IONS[i].d)),
          note: IONS[i].note
        };
      }
    }
    throw new Error('أيون غير معروف: ' + symbol);
  }

  // fill the five d orbitals singly first, then pair up, so the count follows Hund's rule
  function unpairedElectrons(d) {
    var n = num(d, 'عدد إلكترونات d');
    if (n < 0 || n > 10) throw new Error('عدد إلكترونات d لازم يكون بين صفر و10');
    return n <= 5 ? n : 10 - n;
  }

  function magneticBehaviour(unpaired) {
    var n = num(unpaired, 'عدد الإلكترونات المنفردة');
    if (n < 0 || n > 5) throw new Error('عدد الإلكترونات المنفردة لازم يكون بين صفر و5');
    return n === 0 ? 'دايامغناطيسي (تنجذب للمجال المغناطيسي ضعيفاً وتتنافر معه)' : 'بارامغناطيسي (تنجذب للمجال المغناطيسي)';
  }

  function byColour(colour) {
    var key = String(colour === null || colour === undefined ? '' : colour).trim();
    if (!key) throw new Error('اكتب اللون');
    var out = [], i;
    for (i = 0; i < IONS.length; i++) {
      if (IONS[i].colour.indexOf(key) >= 0) out.push(IONS[i].symbol);
    }
    if (!out.length) throw new Error('مفيش أيون في الجدول باللون ده');
    return out;
  }

  // the two reasons the series is coloured and magnetic, in the words of the answer
  function why() {
    return {
      coloured: 'الأيونات الملونة فيها إلكترونات d غير ممتلئة، فالإلكترون ينتقل بين مستويات d المنفصلة قليلاً بامتصاص جزء من الضوء وإظهار اللون المكمل',
      magnetic: 'الإلكترونات المنفردة في d لها عزوم مغناطيسية لا يلغي بعضها بعضاً، فينجذب الأيون للمجال المغناطيسي',
      catalysts: 'الأيونات الانتقالية بتعمل حفازات لأنها بتاخد حالات تأكسد مختلفة بسهولة',
      colourless: 'الأيونات العديمة اللون d فيها فاضية أو ممتلئة تماماً، فمفيش انتقال إلكتروني ممكن'
    };
  }

  var api = {
    all: all,
    ion: ion,
    unpairedElectrons: unpairedElectrons,
    magneticBehaviour: magneticBehaviour,
    byColour: byColour,
    why: why
  };

  if (typeof module === 'object' && module.exports) module.exports = api;
  root.TransitionElements = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);