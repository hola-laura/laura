(function () {
  'use strict';

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var app = document.getElementById('app');
  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };
  var NS = 'http://www.w3.org/2000/svg';

  // ---------- story ----------
  // Trail segments drawn over the map illustration (image coordinates, 864 × 1536)
  var START = { d: 'M 560 1232 C 545 1170 470 1130 440 1075 S 440 1010 452 992', from: [560, 1232], end: [452, 992] };
  var LEGS = [
    {
      to: 'the Clock Tower', short: 'Clock Tower', n: 3, steps: 900, min: 8,
      d: 'M 452 992 C 505 975 540 950 520 922 S 468 868 474 832 S 505 782 548 758 S 618 712 642 678 S 668 622 646 596 S 604 560 614 534',
      from: [452, 992], end: [614, 534], view: '300 230 500 1082',
      help: {
        5: '5 minutes is about 560 steps: most of the way to your next stop.',
        8: '8 minutes is about 900 steps: enough to reach your next stop.',
        15: '15 minutes is about 1,700 steps: past the Clock Tower and up the lantern path, halfway to the Academy Gates.'
      },
      art: 'assets/tower.webp', artPos: '50% 50%', alt: 'The Clock Tower at dusk, lanterns floating up',
      title: 'You reached the Clock Tower',
      story: 'The clock struck one as you arrived. Behind the little wooden door, a stair winds up to the bell, and someone has left a note: the academy gates open for those who keep walking.',
      notif: 'The lanterns are already lit.'
    },
    {
      to: 'the Academy Gates', short: 'Academy Gates', n: 4, steps: 1000, min: 9,
      d: 'M 614 534 C 609.2 530.8 594.8 520.7 585 515 C 575.2 509.3 562.5 505.5 555 500 C 547.5 494.5 541.2 488.3 540 482 C 538.8 475.7 543.0 469.0 548 462 C 553.0 455.0 565.0 447.0 570 440 C 575.0 433.0 578.8 426.7 578 420 C 577.2 413.3 571.7 405.3 565 400 C 558.3 394.7 546.8 392.3 538 388 C 529.2 383.7 518.7 379.0 512 374 C 505.3 369.0 498.7 363.3 498 358 C 497.3 352.7 501.8 346.2 508 342 C 514.2 337.8 525.5 336.3 535 333 C 544.5 329.7 558.3 326.2 565 322 C 571.7 317.8 576.7 312.3 575 308 C 573.3 303.7 563.8 299.5 555 296 C 546.2 292.5 531.2 290.7 522 287 C 512.8 283.3 503.7 278.5 500 274 C 496.3 269.5 496.7 264.0 500 260 C 503.3 256.0 512.5 253.3 520 250 C 527.5 246.7 540.8 241.7 545 240',
      from: [614, 534], end: [545, 240], view: '300 40 500 1082',
      help: {
        5: '5 minutes is about 560 steps: up the lantern path, about halfway to the gates.',
        9: '9 minutes is about 1,000 steps: enough to reach the Academy Gates.',
        15: '15 minutes is about 1,700 steps: through the Academy Gates and across the courtyard.'
      },
      art: 'assets/gates.webp', artPos: '50% 50%', alt: 'Open iron gates at the top of the path, the academy glowing beyond',
      title: 'You reached the Academy Gates',
      story: 'The iron gates swung open before you touched them. Beyond, the great hall was glowing, and a voice from the bell tower called down: two more stops, and the hall is yours.',
      notif: 'The gates are lit tonight.'
    }
  ];
  var TOTAL_STOPS = 6;

  // Illustrative data, consistent with the Figma file
  var week = [['W', 18], ['T', 9], ['F', 22], ['S', 25], ['S', 6], ['M', 11], ['T', 5]];
  var MAX = 30;
  var state = { leg: 0, when: 'after lunch', time: '13:30', dur: 8, reminder: false, steps: 4820, minutes: 96, planned: false, shownSteps: 0, shownMinutes: 0 };

  var fmt = function (n) { return Math.round(n).toLocaleString('en-GB'); };
  var cap = function (t) { return t.charAt(0).toUpperCase() + t.slice(1); };
  var wait = function (ms) { return new Promise(function (r) { setTimeout(r, reduce ? 0 : ms); }); };
  var ease = function (t) { return -(Math.cos(Math.PI * t) - 1) / 2; };
  var leg = function () { return LEGS[state.leg]; };
  var stepsFor = function (l, dur) { return dur === l.min ? l.steps : ({ 5: 560, 8: 900, 9: 1000, 15: 1700 })[dur]; };
  var walkName = function () { return ({ 'after lunch': 'after-lunch walk', 'on my way home': 'walk home', 'before dinner': 'before-dinner walk' })[state.when]; };

  function countTo(el, from, to, ms) {
    if (reduce || from === to) { el.textContent = fmt(to); return Promise.resolve(); }
    return new Promise(function (done) {
      var t0 = performance.now();
      (function frame(now) {
        var p = Math.min(1, (now - t0) / ms);
        el.textContent = fmt(from + (to - from) * ease(p));
        if (p < 1) requestAnimationFrame(frame); else done();
      })(t0);
    });
  }

  // ---------- screens ----------
  function show(name) {
    app.dataset.state = name;
    app.scrollTop = 0;
    $$('.screen').forEach(function (s) {
      var on = s.dataset.screen === name;
      s.classList.toggle('is-active', on);
      s.classList.toggle('is-behind', name === 'plan' && s.dataset.screen === 'today');
      s.setAttribute('aria-hidden', on ? 'false' : 'true');
      if (on) s.removeAttribute('inert'); else s.setAttribute('inert', '');
    });
  }

  function toast(msg, ms) {
    var t = $('[data-toast]');
    t.textContent = msg;
    t.classList.add('is-in');
    clearTimeout(toast._t);
    toast._t = setTimeout(function () { t.classList.remove('is-in'); }, ms || 2200);
  }

  // ---------- today ----------
  var barsEl = $('[data-bars]');
  function buildBars() {
    week.forEach(function (d, i) {
      var b = document.createElement('span');
      b.className = 'bar' + (i === 2 || i === 3 ? ' strong' : '') + (i === 6 ? ' today' : '');
      b.innerHTML = '<i></i><b>' + d[0] + '</b>';
      barsEl.appendChild(b);
    });
    var area = 104 - 22;
    $('.guide', barsEl).style.top = (area - (150 / 7) / MAX * area) + 'px';
  }
  function paintBars(stagger) {
    $$('.bar i', barsEl).forEach(function (el, i) {
      setTimeout(function () { el.style.height = Math.max(4, Math.min(week[i][1], MAX) / MAX * 100) + '%'; }, reduce ? 0 : (stagger ? i * 70 : 0));
    });
  }
  function gapCopy() {
    var left = 150 - state.minutes;
    if (left <= 0) return 'You’ve reached 150 minutes this week.';
    var perDay = Math.ceil(left / 7);
    return 'Weekdays are where the gap is. About ' + perDay + ' minute' + (perDay === 1 ? '' : 's') + ' a day closes it: two songs’ worth of walking.';
  }

  function renderToday() {
    var l = leg();
    $('[data-story-title]').textContent = 'Lantern Academy · ' + (2 + state.leg) + ' of ' + TOTAL_STOPS;
    $('[data-story-sub]').textContent = l ? l.short + ', ' + l.min + ' min away' : 'The Great Hall is next';
    $('[data-story]').classList.remove('is-planned');
    var cta = $('[data-cta]');
    if (l) { cta.textContent = 'Plan a ' + l.min + '-minute walk'; cta.dataset.action = 'open-plan'; }
    else { cta.textContent = 'Start the demo again'; cta.dataset.action = 'restart'; }
    $('[data-gap]').textContent = gapCopy();
    barsEl.setAttribute('aria-label', 'Active minutes, last 7 days: ' + state.minutes + ' of 150. Strongest days: Friday and Saturday.');
  }

  async function goToday() {
    state.planned = false;
    renderToday();
    show('today');
    $('.today-scroll').scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    if (state.shownSteps !== state.steps || state.shownMinutes !== state.minutes) {
      var fromSteps = state.shownSteps, fromMin = state.shownMinutes;
      state.shownSteps = state.steps;
      state.shownMinutes = state.minutes;
      await wait(450);
      countTo($('[data-steps]'), fromSteps, state.steps, 1400);
      countTo($('[data-minutes]'), fromMin, state.minutes, 1400);
      paintBars(false);
    }
  }

  // ---------- plan ----------
  function swapToken(key, text) {
    var el = $('[data-tok="' + key + '"]');
    if (!el || el.textContent === text) return;
    el.classList.add('swap');
    setTimeout(function () { el.textContent = text; el.classList.remove('swap'); }, reduce ? 0 : 220);
  }
  function setHelper(text) {
    var h = $('[data-helper]');
    if (h.textContent === text) return;
    h.style.opacity = 0;
    setTimeout(function () { h.textContent = text; h.style.opacity = 1; }, reduce ? 0 : 200);
  }

  function preparePlan() {
    var l = leg();
    state.dur = l.min;
    var box = $('[data-dur-chips]');
    box.innerHTML = '';
    [5, l.min, 15].forEach(function (m) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'chip' + (m === l.min ? ' is-sel' : '');
      b.dataset.val = m;
      b.textContent = m === l.min ? m + ' min · to the next stop' : m + ' min';
      box.appendChild(b);
    });
    $('[data-tok="dur"]').textContent = l.min + ' minutes';
    $('[data-tok="verb"]').textContent = 'to reach';
    $('[data-tok="dest"]').textContent = l.to;
    $('[data-helper]').textContent = l.help[l.min];
  }

  $$('.chips').forEach(function (group) {
    group.addEventListener('click', function (e) {
      var chip = e.target.closest('.chip');
      if (!chip) return;
      $$('.chip', group).forEach(function (c) { c.classList.toggle('is-sel', c === chip); });
      if (group.dataset.group === 'when') {
        state.when = chip.dataset.val;
        state.time = chip.dataset.time;
        swapToken('when', state.when);
        $('[data-rem-title]').textContent = 'Remind me ' + state.when;
        $('[data-rem-sub]').textContent = 'One nudge at ' + state.time + '. Nothing else.';
      } else {
        var l = leg();
        state.dur = +chip.dataset.val;
        swapToken('dur', state.dur + ' minutes');
        swapToken('verb', state.dur < l.min ? 'to get closer to' : 'to reach');
        setHelper(l.help[state.dur]);
      }
    });
  });

  // ---------- map helpers ----------
  function svgEl(tag, attrs) {
    var el = document.createElementNS(NS, tag);
    Object.keys(attrs).forEach(function (k) { el.setAttribute(k, attrs[k]); });
    return el;
  }
  function drawDone(group, upTo) {
    group.innerHTML = '';
    var segs = [START].concat(LEGS.slice(0, upTo));
    segs.forEach(function (s) { group.appendChild(svgEl('path', { 'class': 'trail-done', d: s.d })); });
    group.appendChild(svgEl('circle', { 'class': 'stop done', cx: START.from[0], cy: START.from[1], r: 9 }));
    segs.forEach(function (s) { group.appendChild(svgEl('circle', { 'class': 'stop done', cx: s.end[0], cy: s.end[1], r: 9 })); });
  }

  // ---------- walk ----------
  var trail = $('[data-trail]');
  var walker = $('[data-walker]');
  var L = 0;

  function placeWalker(p) {
    var pt = trail.getPointAtLength(L * p);
    walker.setAttribute('transform', 'translate(' + pt.x + ' ' + pt.y + ')');
    trail.style.strokeDashoffset = L * (1 - p);
  }

  function setupWalk() {
    var l = leg();
    $('[data-map]').setAttribute('viewBox', l.view);
    drawDone($('[data-done]'), state.leg);
    $('[data-ghost]').setAttribute('d', l.d);
    trail.setAttribute('d', l.d);
    L = trail.getTotalLength();
    trail.style.strokeDasharray = L;
    var t = $('[data-target]');
    t.classList.remove('is-hit');
    $$('circle', t).forEach(function (c) { c.setAttribute('cx', l.end[0]); c.setAttribute('cy', l.end[1]); });
    $('.target-ring', t).style.transformOrigin = l.end[0] + 'px ' + l.end[1] + 'px';
    placeWalker(0);
    $('[data-walk-title]').textContent = 'Walking to ' + l.to;
    $('[data-walk-bar]').style.width = '0%';
    $('[data-walk-steps]').textContent = fmt(state.steps);
    $('[data-walk-left]').textContent = fmt(l.steps) + ' steps to go';
  }

  function runWalk(add, target) {
    var start = state.steps;
    var total = reduce ? 1 : 3800 + add * 1.6;
    var stepsEl = $('[data-walk-steps]');
    var bar = $('[data-walk-bar]');
    var left = $('[data-walk-left]');
    var l = leg();
    var reached = false;
    return new Promise(function (done) {
      var t0 = performance.now();
      (function frame(now) {
        var p = Math.min(1, (now - t0) / total);
        var walked = add * ease(p);
        var toStop = Math.min(1, walked / target);
        placeWalker(toStop);
        stepsEl.textContent = fmt(start + walked);
        bar.style.width = (toStop * 100) + '%';
        if (toStop >= 1 && !reached) {
          reached = true;
          $('[data-target]').classList.add('is-hit');
          $('[data-walk-title]').textContent = 'You’ve arrived';
          left.textContent = 'You reached ' + l.to;
        } else if (!reached) {
          left.textContent = fmt(target - walked) + ' steps to go';
        }
        if (p < 1) requestAnimationFrame(frame); else done(reached);
      })(t0);
    });
  }

  async function startWalk() {
    var l = leg();
    var n = $('.notif');
    n.classList.remove('is-in');
    n.setAttribute('tabindex', '-1');
    n.setAttribute('aria-hidden', 'true');
    $('[data-time]').textContent = state.time;
    setupWalk();
    show('walk');
    await wait(1300);
    var add = stepsFor(l, state.dur);
    var reached = await runWalk(add, l.steps);
    state.steps += add;
    state.minutes += state.dur;
    week[6][1] += state.dur;
    if (reached) {
      await wait(1400);
      showArrive(l);
      state.leg += 1;
    } else {
      $('[data-walk-left]').textContent = fmt(l.steps - add) + ' steps to go. A good start.';
      await wait(1800);
      await goToday();
      $('[data-story-sub]').textContent = l.short + ', ' + fmt(l.steps - add) + ' steps away';
      toast(fmt(add) + ' steps closer to ' + l.to);
    }
  }

  // ---------- arrive ----------
  function showArrive(l) {
    var img = $('[data-a-img]');
    img.src = l.art;
    img.alt = l.alt;
    img.style.objectPosition = l.artPos;
    $('[data-a-label]').textContent = 'Stop ' + l.n + ' of ' + TOTAL_STOPS + ' · Lantern Academy';
    $('[data-a-title]').textContent = l.title;
    $('[data-a-story]').textContent = l.story;
    $('.a-chips').innerHTML = '<li>Plan done ✓</li><li>' + fmt(state.steps) + ' steps today</li><li>+' + state.dur + ' active min</li>';
    var next = LEGS[LEGS.indexOf(l) + 1];
    $('[data-a-btn]').textContent = next ? 'Next stop: ' + next.to : 'Back to today';
    show('arrive');
  }

  // ---------- next stop ----------
  function showNext() {
    var l = leg();
    var prev = LEGS[state.leg - 1];
    $('[data-nmap]').setAttribute('viewBox', l.view);
    drawDone($('[data-ndone]'), state.leg);
    $('[data-npreview]').setAttribute('d', l.d);
    $('[data-nghost]').setAttribute('d', '');
    ['[data-nring]', '[data-nstop]'].forEach(function (s) { var c = $(s); c.setAttribute('cx', l.end[0]); c.setAttribute('cy', l.end[1]); });
    $('[data-nring]').style.transformOrigin = l.end[0] + 'px ' + l.end[1] + 'px';
    ['[data-nhalo]', '[data-nyou]'].forEach(function (s) { var c = $(s); c.setAttribute('cx', l.from[0]); c.setAttribute('cy', l.from[1]); });
    $('[data-n-top]').textContent = 'Lantern Academy · ' + (l.n - 1) + ' of ' + TOTAL_STOPS + ' done';
    $('[data-n-label]').textContent = 'Next stop · ' + l.n + ' of ' + TOTAL_STOPS;
    $('[data-n-title]').textContent = cap(l.to);
    $('[data-n-sub]').textContent = 'About ' + fmt(l.steps) + ' steps from ' + (prev ? prev.to : 'here') + ': ' + l.min + ' minutes of walking.';
    $('[data-n-cta]').textContent = 'Plan a ' + l.min + '-minute walk';
    renderToday();
    show('next');
  }

  // ---------- actions ----------
  document.addEventListener('click', async function (e) {
    var a = e.target.closest('[data-action]');
    if (!a) return;
    if (a.tagName === 'A') e.preventDefault();
    var act = a.dataset.action;

    if (act === 'open-plan') {
      if (!leg()) return;
      preparePlan();
      if (app.dataset.state === 'next') { goToday(); await wait(80); }
      show('plan');
      setTimeout(function () { $('[data-action="close-plan"]').focus({ preventScroll: true }); }, 400);
    }
    if (act === 'close-plan') { goToday(); }
    if (act === 'to-today') { goToday(); }
    if (act === 'toggle-reminder') {
      state.reminder = a.getAttribute('aria-checked') !== 'true';
      a.setAttribute('aria-checked', String(state.reminder));
    }
    if (act === 'save-plan') {
      var l = leg();
      await goToday();
      state.planned = true;
      $('[data-story]').classList.add('is-planned');
      $('[data-story-sub]').textContent = 'Planned: ' + state.when + ', ' + state.dur + ' min';
      var cta = $('[data-cta]');
      cta.textContent = 'Start walking';
      cta.dataset.action = 'start-walk';
      toast(state.reminder ? 'Plan saved. One reminder at ' + state.time + '.' : 'Plan saved');
      if (state.reminder) {
        await wait(2600);
        if (!state.planned || app.dataset.state !== 'today') return;
        $('[data-time]').textContent = state.time;
        var n = $('.notif');
        n.querySelector('strong').textContent = state.dur < l.min ? cap(state.dur + ' minutes towards ' + l.to) : cap(l.to) + ' is ' + l.min + ' minutes away';
        $('.notif-body span:last-child').textContent = 'Your ' + walkName() + '. ' + l.notif;
        n.classList.add('is-in');
        n.setAttribute('tabindex', '0');
        n.setAttribute('aria-hidden', 'false');
      }
    }
    if (act === 'start-walk') { startWalk(); }
    if (act === 'finish') { if (leg()) showNext(); else goToday(); }
    if (act === 'restart') { window.location.reload(); }
  });

  // ---------- init ----------
  buildBars();
  renderToday();
  show('today');
  setTimeout(function () {
    paintBars(true);
    countTo($('[data-steps]'), 0, state.steps, 1600);
    countTo($('[data-minutes]'), 0, state.minutes, 1600);
    state.shownSteps = state.steps;
    state.shownMinutes = state.minutes;
  }, reduce ? 0 : 450);
})();
