/* KHADMA AGRI v2 — GSAP + ScrollTrigger + Lenis (هادئ، ويحترم prefers-reduced-motion) */
(function () {
  'use strict';
  var root = document.documentElement;

  /* قائمة الهاتف: تعمل دائماً، بدون مكتبات */
  var btn = document.querySelector('.menu-btn');
  var nav = document.getElementById('main-nav');
  if (btn && nav) {
    btn.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      btn.setAttribute('aria-expanded', String(open));
    });
    nav.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') { nav.classList.remove('open'); btn.setAttribute('aria-expanded', 'false'); }
    });
  }

  /* لا حركة: تفضيل المستخدم أو تعذر تحميل المكتبات (يبقى المحتوى ظاهراً) */
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce || !window.gsap || !window.ScrollTrigger) { root.classList.remove('js'); return; }
  gsap.registerPlugin(ScrollTrigger);

  /* Lenis مربوط مع ticker تبع GSAP */
  if (window.Lenis) {
    var lenis = new Lenis({ lerp: 0.1 });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(function (t) { lenis.raf(t * 1000); });
    gsap.ticker.lagSmoothing(0);
    /* روابط # تمر عبر Lenis بدل القفز المباشر */
    document.querySelectorAll('a[href^="#"]').forEach(function (a) {
      a.addEventListener('click', function (e) {
        var target = document.querySelector(a.getAttribute('href'));
        if (target) { e.preventDefault(); lenis.scrollTo(target, { offset: -16 }); }
      });
    });
  }

  /* Blur-in للعنوان: كلمة بكلمة (لا تقسيم بالحرف حتى لا ينقطع الخط العربي) */
  document.querySelectorAll('[data-blur-text]').forEach(function (el) {
    var text = el.textContent.trim();
    el.setAttribute('aria-label', text);
    el.innerHTML = text.split(/\s+/).map(function (w) {
      return '<span class="bt-word" aria-hidden="true">' + w + '</span>';
    }).join(' ');
    gsap.fromTo(el.querySelectorAll('.bt-word'),
      { opacity: 0, filter: 'blur(10px)', y: 14 },
      { opacity: 1, filter: 'blur(0px)', y: 0, duration: 0.9, ease: 'power2.out', stagger: 0.12, delay: 0.1 });
  });

  /* ظهور ناعم للأقسام */
  gsap.utils.toArray('.reveal').forEach(function (sec) {
    gsap.fromTo(sec, { opacity: 0, y: 24 }, {
      opacity: 1, y: 0, duration: 0.8, ease: 'power2.out',
      scrollTrigger: { trigger: sec, start: 'top 85%', once: true }
    });
  });

  /* خطوات التايم لاين تظهر بتتابع خفيف */
  var steps = gsap.utils.toArray('.steps li');
  if (steps.length) {
    gsap.from(steps, {
      opacity: 0, y: 14, duration: 0.6, stagger: 0.12, ease: 'power2.out',
      scrollTrigger: { trigger: '.steps', start: 'top 85%', once: true }
    });
  }

  /* صفوف العروض: ظهور متتابع */
  var rows = gsap.utils.toArray('.row');
  if (rows.length) {
    gsap.from(rows, {
      opacity: 0, y: 12, duration: 0.5, stagger: 0.1, ease: 'power2.out',
      scrollTrigger: { trigger: '.rows', start: 'top 88%', once: true }
    });
  }
})();
