/* Read aloud for the chapter study guides. This file only turns Shea's content into plain text;
   the player itself is the shared one at https://isaymotion.github.io/isabella-voice/voice.js (same for every app).
   Shea's Isabella clips live in their own repo, isabella-voice-shea.
   After changing guide wording (or the wording rules in plain()), re-record that chapter: isabella-voice-shea > Actions > Record clips.
   Until then the app reads the changed section with the device voice, so listeners never hear old text.
   Loads before js/app.js, which calls SheaListen.init() and draws the buttons. If voice.js did not load (first visit offline), no buttons show. */
(function () {
  'use strict';
  var V = window.IsabellaVoice, cur = {}, trackFor = null;
  var NUM = { I: 1, II: 2, III: 3, IV: 4, V: 5 }, WHO = { 'Pt.': 'Patient', 'Clin.': 'Clinician', 'Speech/process': 'Speech and process', 'Mood/affect': 'Mood and affect' };
  function shown(s) { return String(s == null ? '' : s).replace(/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g, function (m, term, text) { return text || term; }); }   // glossary links
  function dash(s) { return s.replace(/([A-Za-zÀ-ž])–(?=[A-Za-zÀ-ž])/g, '$1-'); }
  /* How Shea's shorthand is said aloud. voice.js does the rest (ranges, percent, for example, quotes). */
  function plain(s) {
    return dash(shown(s))
      .replace(/\b(DSM|ICD|SWAP)-(II|III|IV)\b/g, function (m, w, n) { return w + '-' + NUM[n]; }).replace(/-TR\b/g, ' TR')
      .replace(/\b(Parts?|Appendix|Axis|Axes|Section|[Bb]ipolar|[Tt]ype) (IV|V|I{1,3})\b(?!')/g, function (m, w, n) { return w + ' ' + NUM[n]; })
      .replace(/\b(III|II|IV)\b/g, function (m) { return NUM[m]; })
      .replace(/\bLatino\/a\b/g, 'Latino or Latina').replace(/\byes\/no\b/g, 'yes or no').replace(/\band\/or\b/g, 'and or').replace(/\bday\/night\b/g, 'day-night').replace(/\b([Bb])lack\/whiting\b/g, '$1lack-whiting')
      .replace(/ \/ /g, ' or ').replace(/([a-z])\/(?=[a-z])/g, '$1, ')
      .replace(/\b9\/11\b/g, '9 11').replace(/\b1\/15 to 1\/25 of a second\b/g, 'a fifteenth to a twenty-fifth of a second').replace(/\b(\d)\/(\d)\b/g, '$1 out of $2')
      .replace(/\b(\d{1,2}):00\b/g, '$1').replace(/#(?=\d)/g, 'number ').replace(/×\s*(?=\d)/g, 'times ').replace(/(\d)\+/g, '$1 or more').replace(/ \+ /g, ' plus ')
      .replace(/(\d) min\b/g, '$1 minutes').replace(/\b(\d+)\.(\d+)([A-D])\b/g, '$1.$2 $3')
      .replace(/([.?!]) …\s*/g, '$1 ').replace(/…\s*(?=['"”’]?[.,;:?!)])/g, '').replace(/…/g, ', ').replace(/^\s*,\s*/, '').replace(/ {2,}/g, ' ');
  }
  function dot(s) { s = plain(s).trim().replace(/,$/, ''); return !s || /[.!?:]['"”’)]*$/.test(s) ? s : s + '.'; }
  function blockItems(b) {
    var out = [], add = function (s) { s = dot(s); if (s) out.push(s); };
    switch (b.type) {
      case 'p': add(b.text); break;
      case 'list': case 'steps': b.items.forEach(add); break;
      case 'table': add('There is a table here to read on the screen: ' + b.head.filter(Boolean).map(shown).join('; ')); break;
      case 'compare': [b.a, b.b].forEach(function (side) { add(side.title); side.items.forEach(add); }); break;
      case 'case': add('Case: ' + shown(b.title)); add(b.text); break;
      case 'exchange':
        if (b.title) add(b.title);
        b.lines.forEach(function (l) { add((WHO[l.who] || l.who) + ': ' + shown(l.t)); if (l.tag) add('Label: ' + l.tag); });
        if (b.note) add(b.note);
        break;
      case 'pearl': add(b.title); add(b.text); break;
    }
    return out;
  }
  function track(ch, guide) {   // one track per study guide: the same sections, in the same order, as the page
    var hy = guide.highYield, all = function (a) { return a.map(dot); };
    return { key: ch.id + '/guide', title: 'Chapter ' + ch.num + ' study guide', sections: [
      { id: 'intro', title: 'Introduction', items: [dot('Chapter ' + ch.num + ': ' + ch.title), dot(guide.intro)] },
      { id: 'high-yield', title: 'High-yield', items: ['Must know.'].concat(all(hy.mustKnow), 'Common pitfalls.', all(hy.pitfalls), 'Words to use.', hy.phrases.map(function (p) { return dot(p.say) + ' ' + dot(p.when); })) }
    ].concat(guide.sections.map(function (s) {
      return { id: s.id, title: dash(shown(s.title)), items: (s.lede ? [dot(s.lede)] : []).concat(s.blocks.reduce(function (a, b) { return a.concat(blockItems(b)); }, [])) };
    }), { id: 'deeper', title: 'Go deeper in the book', items: guide.deeper.map(function (d) { return dot(d.title) + ' ' + dot(d.text); }) }) };
  }

  var ICON = '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z" fill="currentColor"/><path d="M15 9a4.2 4.2 0 0 1 0 6M17.6 6.5a7.8 7.8 0 0 1 0 11" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/></svg>';
  function label(key) { return cur.key !== key ? 'Listen' : cur.playing ? 'Pause' : 'Resume'; }
  function mark() {   // highlight the title of the section being read, when that page is open
    document.querySelectorAll('.is-speaking').forEach(function (el) { el.classList.remove('is-speaking'); });
    if (!cur.playing || !cur.section || !document.querySelector('[data-listen-track="' + cur.key + '"]')) return;
    var h = document.querySelector('#sec-' + cur.section + ' h2');
    if (h) h.classList.add('is-speaking');
  }
  window.SheaListen = {
    ok: !!V, track: track,
    init: function (o) {   // o: {get, set, track(chapterId)}
      trackFor = o.track;
      if (V) V.init({ app: 'shea', audioBase: 'https://isaymotion.github.io/isabella-voice-shea/', tabbar: '.tabbar', get: o.get, set: o.set });
    },
    button: function (chId) {
      var key = chId + '/guide';
      return V ? '<button type="button" class="btn listen-btn" data-listen-track="' + key + '">' + ICON + '<span>' + label(key) + '</span></button>' : '';
    },
    from: function (chId, secId) {   // the small speaker beside a section title
      return V ? '<button type="button" class="g-listen" data-listen-ch="' + chId + '" data-listen-sec="' + secId + '" aria-label="Listen from this section" title="Listen from here">' + ICON + '</button>' : '';
    }
  };
  if (!V) return;
  document.addEventListener('isabellavoice', function (e) {
    cur = e.detail; mark();
    document.querySelectorAll('[data-listen-track]').forEach(function (b) { var l = label(b.getAttribute('data-listen-track')), s = b.querySelector('span'); if (s.textContent !== l) s.textContent = l; });
  });
  window.addEventListener('hashchange', function () { setTimeout(mark, 60); });
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-listen-track]'), s = e.target.closest('[data-listen-sec]');
    if (b) V.toggle(trackFor(b.getAttribute('data-listen-track').split('/')[0]));
    if (s) { var t = trackFor(s.getAttribute('data-listen-ch')), n = t.sections.map(function (x) { return x.id; }).indexOf(s.getAttribute('data-listen-sec')); V.play(t, Math.max(0, n)); }
    if (e.target.closest('[data-more="voice"]')) setTimeout(V.settings, 0);
  });
})();
