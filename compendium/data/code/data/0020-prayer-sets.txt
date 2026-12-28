/* The five sets of prayers: which prayers are in each, step by step */
/* Each step is one section of the prayer sheet with one row of icons; its prayers are said left to right.
   ✎ To move, add or drop a prayer, change the lists. The names are the keys in PRAYERS (0010-prayers.js). */
const SETS = {
  rep: {
    name: 'Reparation',
    la: 'Reparatio',
    when: 'For the First Friday itself',
    whenLa: 'Prima feria sexta mensis',
    steps: [
      ['cross', 'offering'],
      ['of', 'hm', 'gb'],
      ['reparation'],
      ['litany'],
      ['consecration'],
      ['praises'],
      ['trust'],
    ],
  },
  before: {
    name: 'Before Mass',
    la: 'Ante Missam',
    when: 'In the pew, before Mass begins',
    whenLa: 'Ante Missam',
    steps: [['cross', 'beforeMass'], ['aquinasBefore'], ['contrition', 'notWorthy']],
  },
  after: {
    name: 'After Communion',
    la: 'Post Communionem',
    when: 'Thanksgiving, while the Lord is with you',
    whenLa: 'Gratiarum actio',
    steps: [['anima'], ['aquinasAfter'], ['crucifix', 'of', 'hm', 'gb'], ['confidence']],
  },
  hour: {
    name: 'Holy Hour',
    la: 'Hora Sancta',
    when: 'The Thursday night before, in the garden with Our Lord',
    whenLa: 'Feria quinta, in horto cum Domino',
    steps: [
      ['cross', 'hourOpen'],
      ['watch'],
      ['silence'],
      ['of', 'hm', 'gb'],
      ['miserere'],
      ['litany'],
      ['spiritual', 'trust'],
    ],
  },
  conf: {
    name: 'Confession',
    la: 'Confessio',
    when: 'Within eight days of the First Friday',
    whenLa: 'Intra octo dies',
    steps: [['cross', 'beforeConf'], ['contrition'], ['afterConf', 'gb']],
  },
};
const SET_IDS = Object.keys(SETS);
