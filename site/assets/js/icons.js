/* Simple line icons (24x24). Drawn for this demo. */
window.VD_ICONS = (function () {
  var P = {
    pin: '<path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
    locate: '<circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="2.5" fill="currentColor"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/>',
    phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    map: '<path d="M9 4L3 6v14l6-2 6 2 6-2V4l-6 2-6-2zM9 4v14M15 6v14"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    close: '<path d="M6 6l12 12M18 6L6 18"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.5 3 14.5 0 18M12 3c-3 3.5-3 14.5 0 18"/>',
    star: '<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z" fill="currentColor" stroke="none"/>',
    check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    minus: '<path d="M6 12h12"/>',
    leaf: '<path d="M5 19c0-8 5-13 14-14 0 9-5 14-13 14"/><path d="M5 19l7-7"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>',
    cart: '<path d="M3 4h2.5l2.2 10.5h10.5L20.5 8H7"/><circle cx="9.5" cy="19" r="1.5"/><circle cx="17" cy="19" r="1.5"/>',
    ext: '<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>',
    up: '<path d="M12 19V5M6 11l6-6 6 6"/>',
    filter: '<path d="M4 5h16l-6 8v5l-4 2v-7z"/>',
    share: '<circle cx="18" cy="5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="19" r="2.5"/><path d="M8.2 10.8l7.6-4.4M8.2 13.2l7.6 4.4"/>',
    whatsapp: '<path d="M4 20l1.3-4A8 8 0 1 1 8 18.8z"/><path d="M9 9c0 3 2.5 6 6 6l1-1.5-2-1-1 1c-1-.4-2-1.4-2.4-2.4l1-1-1-2z"/>',
    link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
    instagram: '<rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r="1" fill="currentColor"/>',
    facebook: '<path d="M14 21v-8h3l.5-3.5H14V7.5c0-1 .4-1.7 1.8-1.7h1.8V2.7c-.5-.1-1.6-.2-2.8-.2-2.7 0-4.3 1.6-4.3 4.5v2.5H7.5V13h3v8"/>',
    threads: '<path d="M17 8.5C16 5.8 14.2 4 11.8 4 7.5 4 5.5 7.6 5.5 12s2 8 6.3 8c3.3 0 5.7-1.8 5.7-4.6 0-2.5-2-4-5-4-2.2 0-3.6 1-3.6 2.5 0 1.4 1.2 2.3 2.8 2.3 2.6 0 3.8-2 3.8-5.5"/>',
    heart: '<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>',
    book: '<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19V5M8 7h7"/>',
    home: '<path d="M4 11l8-7 8 7v9H14v-6h-4v6H4z"/>',
    tag: '<path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="8.5" r="1.5"/>',
    users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.5-3.8 3.2-6 6.5-6s6 2.2 6.5 6"/><circle cx="17" cy="9" r="2.5"/><path d="M16 14.2c3 .2 5 2.2 5.5 5.8"/>',
    /* Category icons */
    food: '<path d="M4 11h16a8 8 0 0 1-16 0z"/><path d="M8 7c0-1.5 1-1.5 1-3M12 7c0-1.5 1-1.5 1-3M16 7c0-1.5 1-1.5 1-3"/>',
    cosmetics: '<rect x="9" y="10" width="6" height="11" rx="1"/><path d="M10 10V6l4-3v7"/>',
    fashion: '<path d="M8 4l4 2 4-2 4 4-3 3v9H7v-9L4 8z"/>',
    household: '<path d="M9 3h6v3l2 3v12H7V9l2-3z"/><path d="M7 13h10"/>',
    /* Product illustrations */
    milk: '<path d="M8 3h8v3l2 3v12H6V9l2-3z"/><path d="M6 13h12"/><path d="M10 17c1 .8 3 .8 4 0"/>',
    curd: '<path d="M4 10h16l-2 9H6z"/><path d="M6 10c1-3 3.5-4 6-4s5 1 6 4"/>',
    butter: '<rect x="4" y="9" width="16" height="9" rx="1.5"/><path d="M4 12h16M8 9V7h8v2"/>',
    icecream: '<path d="M8 11l4 10 4-10"/><path d="M7 11a5 5 0 0 1 10 0z"/><path d="M12 6V4"/>',
    block: '<path d="M4 8l8-4 8 4v8l-8 4-8-4z"/><path d="M4 8l8 4 8-4M12 12v8"/>',
    bowl: '<path d="M3 11h18a9 7 0 0 1-18 0z"/><path d="M9 21h6"/><circle cx="9" cy="8" r="1"/><circle cx="13" cy="7" r="1"/><circle cx="15.5" cy="9" r="1"/>',
    jackfruit: '<ellipse cx="12" cy="13" rx="6" ry="8"/><path d="M12 5V2M9 10l1 1M14 9l1 1M9 14l1 1M14 15l1 1M12 12l1 1"/>',
    tube: '<path d="M8 3h8l-1 15H9z"/><rect x="10" y="18" width="4" height="3"/><path d="M8.5 8h7"/>',
    dropper: '<rect x="8" y="10" width="8" height="11" rx="2"/><path d="M10 10V7h4v3M12 7V3"/>',
    lipstick: '<rect x="8" y="13" width="8" height="8" rx="1"/><path d="M9 13V8l6-4v9"/>',
    jar: '<rect x="5" y="8" width="14" height="13" rx="3"/><rect x="7" y="4" width="10" height="4" rx="1"/><path d="M9 14h6"/>',
    wallet: '<rect x="3" y="6" width="18" height="13" rx="2"/><path d="M3 10h18"/><circle cx="16.5" cy="14.5" r="1.2"/>',
    shoe: '<path d="M3 17v-5l5-1 3 3 6 1c2 .4 4 1.5 4 3v1H3z"/><path d="M3 18h18M9 12l1-2M12 13l1-2"/>',
    bag: '<rect x="5" y="7" width="14" height="14" rx="3"/><path d="M9 7V5a3 3 0 0 1 6 0v2M5 13h14"/>',
    spray: '<path d="M8 9h7v12H8z"/><path d="M9 9V5h5l3 2M15 6h4M17 4l2-1M17 8l2 1"/>',
    bottle: '<path d="M9 3h6v3l2 2v13H7V8l2-2z"/><path d="M7 13h10"/><circle cx="12" cy="17" r="1.5"/>',
    detergent: '<path d="M5 7h14v14H5z"/><path d="M8 7V4h8v3"/><circle cx="12" cy="14" r="3"/>'
  };
  function svg(name, cls) {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"' + (cls ? ' class="' + cls + '"' : '') + '>' + (P[name] || P.leaf) + '</svg>';
  }
  return { svg: svg };
})();
