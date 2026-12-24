// Back Parade, what the numbers need to know: is it finished, its own signs, what stands on its pavement. No drawing and no import here: layout.js, names.js and the checks read it.
export default {
  finished: true,
  signs: [
    { name: 'dobsons', plot: 'bp_chippy', text: "DOBSON'S", sub: 'FISH & CHIPS', w: 1100, h: 110, ink: '#f6eed6', ground: '#1f5a86', face: 'sans', worn: .8 },
    { name: 'dobsons_old', plot: 'bp_chippy', text: 'PROVISIONS', free: true, w: 700, h: 120, ink: '#d9cdb4', clear: '#6a4032', worn: 3 },
    { name: 'dobsons_hours', plot: 'bp_chippy', text: 'FRYING TONIGHT', free: true, sub: '5 to 11.30', w: 300, h: 120, ink: '#b01f1a', ground: '#f6f0da', face: 'heavy', worn: .3 },
    { name: 'dobsons_list', plot: 'bp_chippy', text: 'FISH & CHIPS £1.60', w: 220, h: 260, ink: '#1c1c1c', ground: '#f4f0e2', face: 'list', worn: .3 },
  ],
  /** K.pole, K.thing, K.post, K.box: see layout.js. u = metres to the right along the front of the plot, w = metres out from it */
  stand(K) {
    const wire = K.pole('bp_house_3', -.5, .34, 8.2); wire('bp_chippy', 9 * .34 - .02, 5.7); wire('bp_house_3', K.width('bp_house_3') * .5 + .5, 5.25); wire('bp_house_5', K.width('bp_house_5') * .5 + .5, 5.25); wire('nr_1', 1.2, 5.1); wire('nr_2', 2.1, 5.1); wire('nr_3', 1.0, 5.1); wire(K.EVENING ? 'evening_end' : 'qs_chandler', K.EVENING ? 2 : 1.4, K.EVENING ? 6.4 : 5.2, K.EVENING ? .6 : .06);
    K.thing('bin', 'bp_chippy', K.width('bp_chippy') / 2 + 2.6, .42);
  },
};
