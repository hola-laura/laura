(function () {
  'use strict';

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var app = document.getElementById('app');
  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  // Illustrative data, consistent with the Figma file
  var week = [['W', 18], ['T', 9], ['F', 22], ['S', 25], ['S', 6], ['M', 11], ['T', 5]];
  var MAX = 30;
  var STEPS_TO_STOP = 900;
  var stepsFor = { 5: 560, 8: 900, 15: 1700 };
  var helperFor = {
    5: '5 minutes is about 560 steps: most of the way to your next stop.',
    8: '8 minutes is about 900 steps: enough to reach your next stop.',
    15: '15 minutes is about 1,700 steps: past the Clock Tower and up the lantern path, halfway to the Academy Gates.'
  };

  var state = { when: 'after lunch', time: '13:30', dur: 8, reminder: false, steps: 4820, minutes: 96, planned: false };

  var fmt = function (n) { return Math.round(n).toLocaleString('en-GB'); };
  var wait = function (ms) { return new Promise(function (r) { setTimeout(r, reduce ? 0 : ms); }); };
  var ease = function (t) { return -(Math.cos(Math.PI * t) - 1) / 2; };

  function countTo(el, from, to, ms) {
    if (reduce) { el.textContent = fmt(to); return Promise.resolve(); }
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

  // ---------- bars ----------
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
      setTimeout(function () { el.style.height = Math.max(4, week[i][1] / MAX * 100) + '%'; }, reduce ? 0 : (stagger ? i * 70 : 0));
    });
  }

  function gapCopy() {
    var left = 150 - state.minutes;
    if (left <= 0) return 'You’ve reached 150 minutes this week.';
    var perDay = Math.ceil(left / 7);
    return 'Weekdays are where the gap is. About ' + perDay + ' minute' + (perDay === 1 ? '' : 's') + ' a day closes it: two songs’ worth of walking.';
  }

  // ---------- plan ----------
  function swapToken(key, text) {
    var el = $('[data-tok="' + key + '"]');
    if (!el || el.textContent === text) return;
    el.classList.add('swap');
    setTimeout(function () { el.textContent = text; el.classList.remove('swap'); }, reduce ? 0 : 220);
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
        var walkName = { 'after lunch': 'after-lunch walk', 'on my way home': 'walk home', 'before dinner': 'before-dinner walk' }[state.when];
        $('.notif-body span:last-child').textContent = 'Your ' + walkName + '. The lanterns are already lit.';
      } else {
        state.dur = +chip.dataset.val;
        swapToken('dur', state.dur + ' minutes');
        swapToken('verb', state.dur === 5 ? 'to get closer to' : 'to reach');
        var h = $('[data-helper]');
        h.style.opacity = 0;
        setTimeout(function () { h.textContent = helperFor[state.dur]; h.style.opacity = 1; }, reduce ? 0 : 200);
      }
    });
  });

  // ---------- walk ----------
  var trail = $('[data-trail]');
  var walker = $('[data-walker]');
  var L = trail.getTotalLength();

  function placeWalker(p) {
    var pt = trail.getPointAtLength(L * p);
    walker.setAttribute('transform', 'translate(' + pt.x + ' ' + pt.y + ')');
    trail.style.strokeDashoffset = L * (1 - p);
  }

  function resetWalk() {
    trail.style.strokeDasharray = L;
    placeWalker(0);
    $('[data-target]').classList.remove('is-hit');
    $('[data-walk-title]').textContent = 'Walking to the Clock Tower';
    $('[data-walk-bar]').style.width = '0%';
    $('[data-walk-steps]').textContent = fmt(state.steps);
    $('[data-walk-left]').textContent = fmt(STEPS_TO_STOP) + ' steps to go';
  }

  function runWalk() {
    var add = stepsFor[state.dur];
    var start = state.steps;
    var total = reduce ? 1 : 3800 + add * 1.6;
    var stepsEl = $('[data-walk-steps]');
    var bar = $('[data-walk-bar]');
    var left = $('[data-walk-left]');
    var reached = false;
    return new Promise(function (done) {
      var t0 = performance.now();
      (function frame(now) {
        var p = Math.min(1, (now - t0) / total);
        var e = ease(p);
        var walked = add * e;
        var toStop = Math.min(1, walked / STEPS_TO_STOP);
        placeWalker(toStop);
        stepsEl.textContent = fmt(start + walked);
        bar.style.width = (toStop * 100) + '%';
        if (toStop >= 1 && !reached) {
          reached = true;
          $('[data-target]').classList.add('is-hit');
          $('[data-walk-title]').textContent = 'You’ve arrived';
          left.textContent = 'You reached the Clock Tower';
        } else if (!reached) {
          left.textContent = fmt(STEPS_TO_STOP - walked) + ' steps to go';
        }
        if (p < 1) requestAnimationFrame(frame); else done(reached);
      })(t0);
    });
  }

  async function startWalk() {
    var n = $('.notif');
    n.classList.remove('is-in');
    n.setAttribute('tabindex', '-1');
    $('[data-time]').textContent = state.time;
    resetWalk();
    show('walk');
    await wait(1300);
    var reached = await runWalk();
    var add = stepsFor[state.dur];
    state.steps += add;
    if (reached) {
      await wait(1400);
      $('.a-chips').innerHTML = '<li>Plan done ✓</li><li>' + fmt(state.steps) + ' steps today</li><li>+' + state.dur + ' active min</li>';
      show('arrive');
    } else {
      $('[data-walk-left]').textContent = fmt(STEPS_TO_STOP - add) + ' steps to go. A good start.';
      await wait(1800);
      finish(false);
    }
  }

  // ---------- back to today, updated ----------
  async function finish(arrived) {
    var prevSteps = +$('[data-steps]').textContent.replace(/,/g, '');
    var prevMin = state.minutes;
    state.minutes += state.dur;
    week[6][1] += state.dur;
    state.planned = false;
    show('today');
    $('[data-story]').classList.remove('is-planned');
    var cta = $('[data-cta]');
    cta.textContent = 'Plan your next walk';
    cta.dataset.action = 'open-plan';
    if (arrived) {
      $('[data-story-title]').textContent = 'Lantern Academy · 3 of 6';
      $('[data-story-sub]').textContent = 'Academy Gates, 9 min away';
    } else {
      $('[data-story-sub]').textContent = 'Clock Tower, ' + fmt(STEPS_TO_STOP - stepsFor[state.dur]) + ' steps away';
    }
    $('[data-gap]').textContent = gapCopy();
    barsEl.setAttribute('aria-label', 'Active minutes, last 7 days: ' + state.minutes + ' of 150. Strongest days: Friday and Saturday.');
    $('.today-scroll').scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    await wait(500);
    countTo($('[data-steps]'), prevSteps, state.steps, 1400);
    countTo($('[data-minutes]'), prevMin, state.minutes, 1400);
    paintBars(false);
    if (!arrived) toast(fmt(stepsFor[state.dur]) + ' steps closer to the Clock Tower');
  }

  // ---------- actions ----------
  document.addEventListener('click', async function (e) {
    var a = e.target.closest('[data-action]');
    if (!a) return;
    if (a.tagName === 'A') e.preventDefault();
    var act = a.dataset.action;

    if (act === 'open-plan') {
      show('plan');
      setTimeout(function () { $('[data-action="close-plan"]').focus({ preventScroll: true }); }, 400);
    }
    if (act === 'close-plan') {
      show('today');
    }
    if (act === 'toggle-reminder') {
      state.reminder = a.getAttribute('aria-checked') !== 'true';
      a.setAttribute('aria-checked', String(state.reminder));
    }
    if (act === 'save-plan') {
      state.planned = true;
      show('today');
      var story = $('[data-story]');
      story.classList.add('is-planned');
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
        n.querySelector('strong').textContent = state.dur === 5 ? 'Five minutes towards the Clock Tower' : 'The Clock Tower is ' + Math.min(state.dur, 8) + ' minutes away';
        n.classList.add('is-in');
        n.setAttribute('tabindex', '0');
        n.setAttribute('aria-hidden', 'false');
      }
    }
    if (act === 'start-walk') { startWalk(); }
    if (act === 'finish') { finish(true); }
    if (act === 'restart') { window.location.reload(); }
  });

  // ---------- init ----------
  buildBars();
  show('today');
  resetWalk();
  setTimeout(function () {
    paintBars(true);
    countTo($('[data-steps]'), 0, state.steps, 1600);
    countTo($('[data-minutes]'), 0, state.minutes, 1600);
  }, reduce ? 0 : 450);
})();
