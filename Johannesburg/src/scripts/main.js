// Ananse Studios Johannesburg - progressive enhancements (classic script, works from file://)
(function () {
  var STUDIO_EMAIL = 'studios.za@ananse.com';
  var STUDIO_SUBJECT = 'Enquiry - Ananse Studios Johannesburg';

  var toggle = document.querySelector('.menu-toggle');
  var nav = document.getElementById('site-nav');
  if (toggle && nav) {
    var setMenu = function (open) {
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      nav.classList.toggle('open', open);
    };
    toggle.addEventListener('click', function () {
      setMenu(toggle.getAttribute('aria-expanded') !== 'true');
    });
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) setMenu(false);
    });
    document.addEventListener('click', function (e) {
      if (nav.classList.contains('open') && !nav.contains(e.target) && !toggle.contains(e.target))
        setMenu(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('open')) {
        setMenu(false);
        toggle.focus();
      }
    });
  }

  var reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) {
            en.target.classList.add('in');
            io.unobserve(en.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    reveals.forEach(function (el) {
      io.observe(el);
    });
  } else {
    reveals.forEach(function (el) {
      el.classList.add('in');
    });
  }

  var gallery = document.getElementById('gallery');
  var lightbox = document.getElementById('lightbox');
  if (gallery && lightbox && typeof lightbox.showModal === 'function') {
    var items = Array.prototype.slice.call(gallery.querySelectorAll('button'));
    var lbImg = lightbox.querySelector('img');
    var lbCap = lightbox.querySelector('[data-caption]');
    var idx = 0;
    var show = function (i) {
      idx = (i + items.length) % items.length;
      var img = items[idx].querySelector('img');
      lbImg.src = img.src;
      lbImg.alt = img.alt;
      lbCap.textContent = img.alt + ' (' + (idx + 1) + ' / ' + items.length + ')';
    };
    items.forEach(function (b, i) {
      b.addEventListener('click', function () {
        show(i);
        lightbox.showModal();
      });
    });
    lightbox.querySelector('[data-prev]').addEventListener('click', function () {
      show(idx - 1);
    });
    lightbox.querySelector('[data-next]').addEventListener('click', function () {
      show(idx + 1);
    });
    lightbox.querySelector('[data-close]').addEventListener('click', function () {
      lightbox.close();
    });
    lightbox.addEventListener('click', function (e) {
      if (e.target === lightbox) lightbox.close();
    });
    lightbox.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') show(idx - 1);
      if (e.key === 'ArrowRight') show(idx + 1);
    });
    var more = document.getElementById('gallery-more');
    if (more)
      more.addEventListener('click', function () {
        var exp = gallery.classList.toggle('expanded');
        more.textContent = exp ? 'Show fewer photos' : 'View all ' + items.length + ' photos';
        more.setAttribute('aria-expanded', String(exp));
      });
  }

  var tabs = Array.prototype.slice.call(document.querySelectorAll('.tabs .tab'));
  var cards = Array.prototype.slice.call(document.querySelectorAll('.rental'));
  var status = document.getElementById('catalogue-status');
  tabs.forEach(function (tab) {
    var f = tab.getAttribute('data-filter');
    var c = tab.querySelector('[data-count]');
    if (c)
      c.textContent = cards.filter(function (r) {
        return f === 'all' || r.getAttribute('data-type') === f;
      }).length;
  });
  var select = function (tab, focus) {
    tabs.forEach(function (t) {
      t.setAttribute('aria-selected', 'false');
      t.tabIndex = -1;
    });
    tab.setAttribute('aria-selected', 'true');
    tab.tabIndex = 0;
    if (focus) tab.focus();
    var f = tab.getAttribute('data-filter'),
      n = 0;
    cards.forEach(function (r) {
      r.hidden = f !== 'all' && r.getAttribute('data-type') !== f;
      if (!r.hidden) n++;
    });
    if (status) status.textContent = 'Showing ' + n + ' service' + (n === 1 ? '' : 's');
  };
  tabs.forEach(function (tab, i) {
    tab.addEventListener('click', function () {
      select(tab);
    });
    tab.addEventListener('keydown', function (e) {
      var k = e.key,
        j = null;
      if (k === 'ArrowRight' || k === 'ArrowDown') j = (i + 1) % tabs.length;
      else if (k === 'ArrowLeft' || k === 'ArrowUp') j = (i - 1 + tabs.length) % tabs.length;
      else if (k === 'Home') j = 0;
      else if (k === 'End') j = tabs.length - 1;
      if (j !== null) {
        e.preventDefault();
        select(tabs[j], true);
      }
    });
  });
  // A direct link to a package card (e.g. #small-runs) shows its tab first.
  var revealLinked = function () {
    var id = window.location.hash.slice(1);
    var card = id ? document.getElementById(id) : null;
    if (!card || !card.classList.contains('rental') || !card.hidden) return;
    var t = tabs.filter(function (x) {
      return x.getAttribute('data-filter') === card.getAttribute('data-type');
    })[0];
    if (t) {
      select(t);
      card.scrollIntoView({ block: 'start' });
    }
  };
  window.addEventListener('hashchange', revealLinked);
  revealLinked();

  document.querySelectorAll('[data-jump]').forEach(function (a) {
    a.addEventListener('click', function () {
      var t = tabs.filter(function (x) {
        return x.getAttribute('data-filter') === a.getAttribute('data-jump');
      })[0];
      if (t) select(t);
    });
  });

  var msg = document.getElementById('message');
  document.querySelectorAll('[data-service]').forEach(function (b) {
    b.addEventListener('click', function () {
      if (!msg) return;
      var line = 'Service: ' + b.getAttribute('data-service');
      if (msg.value.indexOf(line) !== -1) return;
      var cur = msg.value.replace(/\s+$/, '');
      msg.value = cur ? cur + '\n' + line : line + '\n\n';
      setTimeout(function () {
        try {
          msg.focus({ preventScroll: true });
        } catch (err) {
          msg.focus();
        }
      }, 450);
    });
  });

  var form = document.getElementById('contact-form');
  var status = document.getElementById('form-status');
  if (form && status) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!form.reportValidity()) return;
      var v = function (n) {
        return form.elements[n].value.trim();
      };
      var body =
        'Name: ' +
        v('name') +
        '\nEmail: ' +
        v('email') +
        (v('phone') ? '\nPhone / WhatsApp: ' + v('phone') : '') +
        '\n\n' +
        v('message');
      var to = encodeURIComponent(STUDIO_EMAIL);
      var su = encodeURIComponent(STUDIO_SUBJECT);
      var bd = encodeURIComponent(body);
      var options = [
        ['Gmail', 'https://mail.google.com/mail/?view=cm&fs=1&to=' + to + '&su=' + su + '&body=' + bd],
        ['Outlook', 'https://outlook.live.com/mail/0/deeplink/compose?to=' + to + '&subject=' + su + '&body=' + bd],
        ['Email app', 'mailto:' + STUDIO_EMAIL + '?subject=' + su + '&body=' + bd],
      ];
      status.textContent = '';
      var p = document.createElement('p');
      p.textContent = 'Your inquiry is ready. Choose how to send it:';
      status.appendChild(p);
      var row = document.createElement('div');
      row.className = 'send-options';
      options.forEach(function (o) {
        var a = document.createElement('a');
        a.className = 'btn btn-sm btn-outline';
        a.href = o[1];
        a.textContent = o[0];
        if (o[1].indexOf('https:') === 0) {
          a.target = '_blank';
          a.rel = 'noopener';
        }
        row.appendChild(a);
      });
      var copy = document.createElement('button');
      copy.type = 'button';
      copy.className = 'btn btn-sm btn-outline';
      copy.textContent = 'Copy message';
      copy.addEventListener('click', function () {
        copyText('To: ' + STUDIO_EMAIL + '\nSubject: ' + STUDIO_SUBJECT + '\n\n' + body, function (ok) {
          copy.textContent = ok ? 'Copied!' : 'Copy failed';
        });
      });
      row.appendChild(copy);
      status.appendChild(row);
      var note = document.createElement('p');
      note.textContent = 'Or email us directly at ' + STUDIO_EMAIL + '.';
      status.appendChild(note);
      row.firstChild.focus();
    });
  }

  function copyText(text, done) {
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(
        function () {
          done(true);
        },
        function () {
          done(false);
        }
      );
      return;
    }
    var t = document.createElement('textarea');
    t.value = text;
    t.setAttribute('readonly', '');
    t.style.position = 'fixed';
    t.style.opacity = '0';
    document.body.appendChild(t);
    t.select();
    var ok = false;
    try {
      ok = document.execCommand('copy');
    } catch (err) {}
    document.body.removeChild(t);
    done(ok);
  }

  // Plain email links: still try the email app, and copy the address for visitors without one.
  document.querySelectorAll('a[href^="mailto:"]').forEach(function (a) {
    a.addEventListener('click', function () {
      copyText(STUDIO_EMAIL, function (ok) {
        if (!ok) return;
        a.classList.add('copied');
        clearTimeout(a._copiedTimer);
        a._copiedTimer = setTimeout(function () {
          a.classList.remove('copied');
        }, 2200);
      });
    });
  });

  var toTop = document.querySelector('.to-top');
  var toTopFrom = document.getElementById('offerings');
  if (toTop && toTopFrom) {
    var updateToTop = function () {
      var start = toTopFrom.getBoundingClientRect().top + window.scrollY - window.innerHeight / 2;
      toTop.classList.toggle('show', window.scrollY > start);
    };
    window.addEventListener('scroll', updateToTop, { passive: true });
    window.addEventListener('resize', updateToTop);
    updateToTop();
    toTop.addEventListener('click', function (e) {
      e.preventDefault();
      window.scrollTo({ top: 0 });
      var logo = document.querySelector('.site-header .logo');
      if (logo) logo.focus({ preventScroll: true });
    });
  }

  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
})();
