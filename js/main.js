(function () {
  document.documentElement.classList.add('js');

  // Mobile menu
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('global-nav');
  function setMenu(open) {
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'メニューを閉じる' : 'メニューを開く');
    nav.classList.toggle('is-open', open);
    document.body.style.overflow = open ? 'hidden' : '';
  }
  toggle.addEventListener('click', function () {
    setMenu(toggle.getAttribute('aria-expanded') !== 'true');
  });
  nav.querySelectorAll('a').forEach(function (a) {
    a.addEventListener('click', function () { setMenu(false); });
  });

  // Header shadow / to-top button
  var header = document.querySelector('.header');
  var toTop = document.querySelector('.to-top');
  function onScroll() {
    var y = window.scrollY;
    header.classList.toggle('is-scrolled', y > 10);
    toTop.classList.toggle('is-show', y > 600);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Hero slideshow (2秒ごとに切り替え)
  var slides = document.querySelectorAll('.hero__slides img');
  var dots = document.querySelectorAll('.hero__dots span');
  if (slides.length > 1) {
    var cur = 0;
    setInterval(function () {
      slides[cur].classList.remove('is-active');
      if (dots[cur]) dots[cur].classList.remove('is-active');
      cur = (cur + 1) % slides.length;
      slides[cur].classList.add('is-active');
      if (dots[cur]) dots[cur].classList.add('is-active');
    }, 2000);
  }

  // Fade-in on scroll
  var targets = document.querySelectorAll(
    '.sec-head, .message, .service, .ai-link, .work, .plan, .term, .notice, .price-ai, .monitor__box, .flow__item, .profile, .faq__item, .form'
  );
  targets.forEach(function (el) { el.classList.add('fade'); });
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -10% 0px' });
    targets.forEach(function (el) { io.observe(el); });
  } else {
    targets.forEach(function (el) { el.classList.add('is-in'); });
  }

  // Contact form (Web3Forms)
  var form = document.getElementById('contact-form');
  if (form) {
    // AI活用研修講師ページから来た場合は、ご相談の種類を選択しておく
    if (/[?&]type=ai\b/.test(location.search)) {
      var aiChoice = form.querySelector('input[value="AI活用研修講師の依頼"]');
      if (aiChoice) aiChoice.checked = true;
    }
    var errBox = document.getElementById('form-error');
    var btn = document.getElementById('form-btn');
    var done = document.getElementById('form-done');
    var MAIL = 'ka.bs.8.42@gmail.com';

    function showError(msg) { errBox.textContent = msg; errBox.hidden = false; }

    form.addEventListener('input', function (e) {
      e.target.classList.remove('is-invalid');
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      errBox.hidden = true;

      // Check required fields
      var firstBad = null;
      form.querySelectorAll('input[required], textarea[required]').forEach(function (el) {
        var ok = el.type === 'radio' ? !!form.querySelector('input[name="' + el.name + '"]:checked')
          : el.type === 'checkbox' ? el.checked
          : el.value.trim() !== '' && el.checkValidity();
        if (el.type !== 'radio' && el.type !== 'checkbox') el.classList.toggle('is-invalid', !ok);
        if (!ok && !firstBad) firstBad = el;
      });
      if (firstBad) {
        var msg = firstBad.type === 'email' && firstBad.value ? 'メールアドレスの形式をご確認ください。'
          : firstBad.type === 'checkbox' ? '個人情報の取り扱いへの同意にチェックをお願いします。'
          : '必須項目をご入力ください。';
        showError(msg);
        firstBad.focus();
        return;
      }

      var key = form.querySelector('[name="access_key"]').value;
      if (!key || key === 'YOUR_ACCESS_KEY') {
        showError('現在フォームは準備中です。お手数ですが ' + MAIL + ' までメールでお問い合わせください。');
        return;
      }

      var data = {};
      new FormData(form).forEach(function (v, k) { data[k] = v; });
      data.replyto = data.email;

      btn.disabled = true;
      btn.textContent = '送信中…';
      fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(data)
      })
        .then(function (r) { return r.json(); })
        .then(function (res) {
          if (!res.success) throw new Error(res.message);
          form.querySelectorAll('.form__row, .form__agree, .form__submit').forEach(function (el) { el.hidden = true; });
          done.hidden = false;
          form.reset();
        })
        .catch(function () {
          showError('送信できませんでした。時間をおいて再度お試しいただくか、' + MAIL + ' までメールでお問い合わせください。');
        })
        .then(function () {
          btn.disabled = false;
          btn.textContent = '送信する';
        });
    });
  }

  // Copyright year
  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
})();
