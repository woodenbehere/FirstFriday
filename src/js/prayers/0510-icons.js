/* Icon pictures for each prayer */
/* ---------- icon rows and the swipe box ----------
   Every prayer has a picture (its "icon" in PRAYERS). They're the same pictures as in the other Parden prayer apps:
   praying hands for the Our Father, a rose for the Hail Mary, a cross for the Glory Be. Tap the icons as you pray,
   or swipe the box under them: left for the next prayer, right to go back.
   hp-o, hp-i and hp-c are the outer shape, the inner shape and plain lines; the stylesheet colours them. */
const BD_ICON = {
  of: `<circle class="hp-i" r="24"/><g transform="scale(.7) translate(0,2)"><path class="hp-o" d="M1,-24 C5,-23 7,-18 8,-11 L10.5,3 C11.2,7 12.5,9.5 15,11.5 L9.5,18.5 L1,12 Z"/><path class="hp-o" d="M-1,-24 C-5,-23 -7,-18 -8,-11 L-10.5,3 C-11.2,7 -12.5,9.5 -15,11.5 L-9.5,18.5 L-1,12 Z"/><path class="hp-i" d="M9.5,18.5 L15,11.5 L21,16 L15.5,23 Z"/><path class="hp-i" d="M-9.5,18.5 L-15,11.5 L-21,16 L-15.5,23 Z"/></g>`,
  hm: (() => {
    let o = '',
      n = '';
    for (let k = 0; k < 5; k++)
      o += `<ellipse class="hp-o" cx="0" cy="-11" rx="11" ry="13" transform="rotate(${k * 72})"/>`;
    for (let k = 0; k < 5; k++)
      n += `<ellipse class="hp-i" cx="0" cy="-6" rx="6.5" ry="8.5" transform="rotate(${k * 72 + 36})"/>`;
    return o + n + `<path class="hp-c" d="M0,-3 C4,-3 4,3 0,3 C-5,3 -5,-5 1,-6 C7,-6 8,4 1,7"/>`;
  })(),
  chalice: `<circle class="hp-i" cx="0" cy="-21" r="4"/><path class="hp-o" d="M-14,-15 H14 C14,0 8,5 0,5 C-8,5 -14,0 -14,-15Z"/><rect class="hp-i" x="-2.5" y="5" width="5" height="10"/><path class="hp-o" d="M-12,22 C-12,17 -6,15 0,15 C6,15 12,17 12,22Z"/>`,
  heart: `<path class="hp-o" d="M0,22 C-21,7 -21,-10 -9,-10 C-4,-10 -1,-7 0,-4 C1,-7 4,-10 9,-10 C21,-10 21,7 0,22Z"/><path class="hp-i" d="M-1.8,-25 h3.6 v4 h4 v3.4 h-4 v6 h-3.6 v-6 h-4 v-3.4 h4z"/>`,
  heartFlame: `<path class="hp-o" d="M0,22 C-21,7 -21,-10 -9,-10 C-4,-10 -1,-7 0,-4 C1,-7 4,-10 9,-10 C21,-10 21,7 0,22Z"/><path class="hp-i" d="M0,-7 C-5,-12 -3,-18 0,-25 C3,-18 5,-12 0,-7Z"/>`,
  star: `<polygon class="hp-o" points="0,-23 5.8,-7.7 22,-7.1 9.3,2.9 13.6,18.6 0,9.6 -13.6,18.6 -9.3,2.9 -22,-7.1 -5.8,-7.7"/><circle class="hp-i" cx="0" cy="0" r="4"/>`,
  swordHeart: `<g transform="translate(2,2) scale(.85)"><path class="hp-o" d="M0,22 C-21,7 -21,-10 -9,-10 C-4,-10 -1,-7 0,-4 C1,-7 4,-10 9,-10 C21,-10 21,7 0,22Z"/></g><path class="hp-c" d="M-22,-22 L16,16 M-20,-11 L-11,-20"/><path class="hp-i" d="M16,16 L22,22 L19,15Z"/>`,
  drop: `<path class="hp-o" d="M0,-23 C9,-9 15,-1 15,7 A15,15 0 0 1 -15,7 C-15,-1 -9,-9 0,-23Z"/><path class="hp-c" d="M-7,6 C-7,12 -3,14 1,14"/>`,
  tablets: `<path class="hp-o" d="M-21,21 V-11 A9.5,9.5 0 0 1 -2,-11 V21Z"/><path class="hp-o" d="M2,21 V-11 A9.5,9.5 0 0 1 21,-11 V21Z"/><path class="hp-c" d="M-16,-5 h9 M-16,2 h9 M-16,9 h9 M7,-5 h9 M7,2 h9 M7,9 h9"/>`,
  dove: `<path class="hp-o" d="M-21,5 C-11,3 -5,-1 -1,-9 C1,-15 7,-18 11,-15 L19,-13 L13,-9 C14,1 8,11 -4,13 L-14,20 L-11,11 C-15,10 -18,8 -21,5Z"/><path class="hp-i" d="M-3,1 C-7,-9 -15,-16 -22,-19 C-20,-8 -14,-1 -3,1Z"/><circle class="hp-c" cx="9" cy="-12" r=".8"/>`,
  grapes:
    `<path class="hp-c" d="M0,-24 C0,-20 2,-18 4,-17"/><path class="hp-i" d="M3,-19 C10,-25 20,-22 22,-15 C14,-13 8,-14 3,-19Z"/>` +
    [
      [-12, -10],
      [-4, -10],
      [4, -10],
      [12, -10],
      [-8, -2],
      [0, -2],
      [8, -2],
      [-4, 6],
      [4, 6],
      [0, 14],
    ]
      .map(([x, y]) => `<circle class="hp-o" cx="${x}" cy="${y}" r="4.6"/>`)
      .join(''),
  lanceHeart: `<g transform="translate(-3,3) scale(.82)"><path class="hp-o" d="M0,22 C-21,7 -21,-10 -9,-10 C-4,-10 -1,-7 0,-4 C1,-7 4,-10 9,-10 C21,-10 21,7 0,22Z"/></g><path class="hp-c" d="M24,-24 L-4,4"/><path class="hp-i" d="M-4,4 L-10,14 L-1,8Z"/><circle class="hp-i" cx="-6" cy="16" r="2"/>`,
  gb: `<path class="hp-o" d="M-4,-23 h8 v10 h11 v8 h-11 v28 h-8 v-28 h-11 v-8 h11z"/>`,
  fp: `<path class="hp-o" d="M0,20 C-21,5 -21,-12 -9,-12 C-4,-12 -1,-9 0,-6 C1,-9 4,-12 9,-12 C21,-12 21,5 0,20Z"/><path class="hp-i" d="M0,-9 C-5,-14 -3,-19 0,-25 C3,-19 5,-14 0,-9Z"/>`,
  pp: `<circle class="hp-c" cx="0" cy="-17" r="5"/><path class="hp-o" d="M-2,14 C-6,0 -14,-8 -24,-12 C-22,0 -16,10 -2,14Z"/><path class="hp-o" d="M2,14 C6,0 14,-8 24,-12 C22,0 16,10 2,14Z"/><path class="hp-i" d="M0,-9 C3,-9 4,-6 4,-2 L3,12 L-3,12 L-4,-2 C-4,-6 -3,-9 0,-9Z"/>`,
  sc: `<circle class="hp-i" r="23"/><path class="hp-o" d="M-3.5,-17 h7 v10 h10 v7 h-10 v18 h-7 v-18 h-10 v-7 h10z"/>`,
  pb: `<path class="hp-o" d="M0,-12 C-6,-17 -16,-18 -23,-15 V15 C-16,12 -6,13 0,18Z"/><path class="hp-o" d="M0,-12 C6,-17 16,-18 23,-15 V15 C16,12 6,13 0,18Z"/><path class="hp-c" d="M-17,-6 C-12,-8 -7,-8 -4,-6 M-17,1 C-12,-1 -7,-1 -4,1 M4,-6 C7,-8 12,-8 17,-6 M4,1 C7,-1 12,-1 17,1"/>`,
  ap: `<circle class="hp-c" cx="0" cy="-21" r="3.5"/><path class="hp-o" d="M-3.5,-17 h7 v9 h11 v7 h-11 v26 h-7 v-26 h-11 v-7 h11z"/><circle class="hp-i" cx="0" cy="-4.5" r="2.6"/>`,
  gift: `<path class="hp-o" d="M0,6 C-15,-4 -15,-18 -7,-18 C-3,-18 -1,-16 0,-13 C1,-16 3,-18 7,-18 C15,-18 15,-4 0,6Z"/><path class="hp-i" d="M-24,2 C-20,14 -12,17 0,17 C12,17 20,14 24,2 C25,14 16,24 0,24 C-16,24 -25,14 -24,2Z"/>`,
  gethsemane: `<circle class="hp-i" cx="13" cy="-14" r="6"/><path class="hp-c" d="M-9,22 C-8,12 -10,6 -7,-2 M-7,8 C-3,4 0,2 3,2"/><path class="hp-o" d="M-8,-1 C-18,1 -22,-6 -18,-11 C-21,-18 -12,-23 -7,-19 C-2,-23 5,-18 3,-12 C8,-8 3,1 -8,-1Z"/><path class="hp-c" d="M-22,22 H22"/>`,
  candle: `<path class="hp-i" d="M0,-10 C-6,-14 -4,-20 0,-26 C4,-20 6,-14 0,-10Z"/><rect class="hp-o" x="-6" y="-7" width="12" height="23" rx="1.5"/><path class="hp-c" d="M0,-10 V-7"/><path class="hp-o" d="M-15,16 h30 l-4,7 h-22z"/>`,
  lamp: `<path class="hp-i" d="M15,-6 C10,-11 13,-17 17,-23 C20,-17 21,-10 15,-6Z"/><path class="hp-o" d="M-22,-4 C-12,-8 4,-8 10,-3 L20,-4 C18,8 8,14 -2,14 C-13,14 -21,7 -22,-4Z"/><path class="hp-o" d="M-9,14 h14 l4,7 h-22z"/><path class="hp-c" d="M-20,-5 C-26,-6 -26,5 -17,7"/>`,
};
