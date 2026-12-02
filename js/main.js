/**
 * YAGA STUDIO — Logika interfejsu, sterowanie ruchem leśnym, nawigacja i płynne przejścia między stronami
 */

(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', () => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    /* ==========================================================================
       0. EKRAN ŁADOWANIA I PŁYNNE PRZEJŚCIE MONETY DO SEKCJI HERO (FLIP + WAAPI)
       ========================================================================== */
    function getCurrentRotateY(el) {
      const tf = window.getComputedStyle(el).transform;
      if (!tf || tf === 'none') return 0;
      if (tf.startsWith('matrix3d(')) {
        const vals = tf.slice(9, -1).split(',').map(Number);
        const deg = Math.atan2(-vals[2], vals[0]) * (180 / Math.PI);
        return (deg + 360) % 360;
      }
      return 0;
    }

    function initPageLoader() {
      const loader = document.getElementById('page-loader');
      const loaderCoin = document.getElementById('loader-coin');
      const coin3d = document.getElementById('loader-coin-3d');
      const loaderBrand = document.getElementById('loader-brand-text');
      const headerBrand = document.querySelector('.site-header .brand-text');
      const heroTarget = document.getElementById('hero-logo-target');

      if (!loader) {
        document.body.classList.remove('loader-pending');
        return;
      }

      const loaderStart = performance.now();
      const MIN_DISPLAY_MS = 600;
      let finished = false;

      async function completeLoader() {
        if (finished) return;
        finished = true;

        const elapsed = performance.now() - loaderStart;
        if (elapsed < MIN_DISPLAY_MS) {
          await new Promise(resolve => setTimeout(resolve, MIN_DISPLAY_MS - elapsed));
        }

        if (prefersReducedMotion || window.scrollY > 10 || !loaderCoin || !coin3d || !heroTarget) {
          document.body.classList.remove('loader-pending');
          loader.classList.add('is-fading');
          loader.style.pointerEvents = 'none';
          setTimeout(() => loader.remove(), 260);
          return;
        }

        const first = loaderCoin.getBoundingClientRect();
        const last = heroTarget.getBoundingClientRect();
        const dx = (last.left + last.width / 2) - (first.left + first.width / 2);
        const dy = (last.top + last.height / 2) - (first.top + first.height / 2);
        const scale = last.width / first.width;

        const currentDeg = getCurrentRotateY(coin3d);
        const targetDeg = currentDeg + (360 - (currentDeg % 360)) + 360;

        coin3d.style.animation = 'none';
        loader.classList.add('is-fading');
        loader.style.pointerEvents = 'none';

        const easing = 'cubic-bezier(0.23, 1, 0.32, 1)';
        const duration = 700;

        coin3d.animate(
          [
            { transform: `rotateY(${currentDeg}deg)` },
            { transform: `rotateY(${targetDeg}deg)` }
          ],
          { duration, easing, fill: 'forwards' }
        );

        const moveAnim = loaderCoin.animate(
          [
            { transform: 'translate3d(0, 0, 0) scale(1)' },
            { transform: `translate3d(${dx}px, ${dy}px, 0) scale(${scale})` }
          ],
          { duration, easing, fill: 'forwards' }
        );

        if (loaderBrand && headerBrand) {
          const brandFirst = loaderBrand.getBoundingClientRect();
          const brandLast = headerBrand.getBoundingClientRect();
          if (brandFirst.width > 0 && brandLast.width > 0) {
            const brandDx = (brandLast.left + brandLast.width / 2) - (brandFirst.left + brandFirst.width / 2);
            const brandDy = (brandLast.top + brandLast.height / 2) - (brandFirst.top + brandFirst.height / 2);
            const brandScale = brandLast.height / brandFirst.height;

            loaderBrand.animate(
              [
                { transform: 'translate3d(0, 0, 0) scale(1)', opacity: 1 },
                { transform: `translate3d(${brandDx}px, ${brandDy}px, 0) scale(${brandScale})`, opacity: 0.9 }
              ],
              { duration, easing, fill: 'forwards' }
            );
          }
        }

        try {
          await moveAnim.finished;
        } catch (_) {
          // Fallback if animation is cancelled
        }

        document.body.classList.remove('loader-pending');
        loader.remove();
      }

      if (document.readyState === 'complete') {
        completeLoader();
      } else {
        window.addEventListener('load', completeLoader, { once: true });
        setTimeout(completeLoader, 2500);
      }
    }

    initPageLoader();

    /* ==========================================================================
       1. TŁO ANIMOWANE PRZY PRZEWIJANIU (Sekwencja 120 klatek na Canvasie)
       ========================================================================== */
    const bgCanvas = document.getElementById('bg-forest-canvas');
    let updateScrollFrame = () => {};

    if (bgCanvas) {
      const ctx = bgCanvas.getContext('2d', { alpha: false });
      const TOTAL_FRAMES = 120;
      const frames = new Array(TOTAL_FRAMES);
      let currentFrame = 0;
      let targetFrame = 0;
      let lastDrawnIndex = -1;
      let rafId = null;

      function getFrameSrc(index) {
        const num = String(index + 1).padStart(3, '0');
        return `assets/frames/frame_${num}.jpg`;
      }

      function drawCover(img) {
        if (!ctx || !img || !img.complete || img.naturalWidth === 0) return;
        const cw = bgCanvas.width;
        const ch = bgCanvas.height;
        const iw = img.naturalWidth;
        const ih = img.naturalHeight;
        const scale = Math.max(cw / iw, ch / ih);
        const dw = iw * scale;
        const dh = ih * scale;
        const dx = (cw - dw) * 0.5;
        const dy = (ch - dh) * 0.5;
        ctx.drawImage(img, dx, dy, dw, dh);
      }

      function resizeCanvas() {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        bgCanvas.width = Math.max(1, Math.floor(window.innerWidth * dpr));
        bgCanvas.height = Math.max(1, Math.floor(window.innerHeight * dpr));
        const idx = Math.round(currentFrame);
        if (frames[idx] && frames[idx].complete) {
          drawCover(frames[idx]);
          lastDrawnIndex = idx;
        }
      }

      function renderLoop() {
        if (prefersReducedMotion) {
          if (lastDrawnIndex !== 0 && frames[0] && frames[0].complete) {
            drawCover(frames[0]);
            lastDrawnIndex = 0;
          }
          rafId = null;
          return;
        }

        const diff = targetFrame - currentFrame;
        if (Math.abs(diff) < 0.08) {
          currentFrame = targetFrame;
        } else {
          currentFrame += diff * 0.18;
        }

        const idx = Math.max(0, Math.min(TOTAL_FRAMES - 1, Math.round(currentFrame)));
        if (idx !== lastDrawnIndex) {
          let imgToDraw = frames[idx];
          if (!imgToDraw || !imgToDraw.complete || imgToDraw.naturalWidth === 0) {
            // Fallback to nearest loaded frame while remaining frames stream in
            for (let offset = 1; offset < TOTAL_FRAMES; offset++) {
              if (idx - offset >= 0 && frames[idx - offset]?.complete && frames[idx - offset].naturalWidth > 0) {
                imgToDraw = frames[idx - offset];
                break;
              }
              if (idx + offset < TOTAL_FRAMES && frames[idx + offset]?.complete && frames[idx + offset].naturalWidth > 0) {
                imgToDraw = frames[idx + offset];
                break;
              }
            }
          }
          if (imgToDraw && imgToDraw.complete && imgToDraw.naturalWidth > 0) {
            drawCover(imgToDraw);
            lastDrawnIndex = idx;
          }
        }

        if (Math.abs(targetFrame - currentFrame) >= 0.08) {
          rafId = requestAnimationFrame(renderLoop);
        } else {
          rafId = null;
        }
      }

      updateScrollFrame = function () {
        const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        const progress = Math.max(0, Math.min(1, window.scrollY / maxScroll));
        targetFrame = progress * (TOTAL_FRAMES - 1);
        if (!rafId) {
          rafId = requestAnimationFrame(renderLoop);
        }
      };

      resizeCanvas();

      // Load first frame immediately, then preload remaining frames
      const firstImg = new Image();
      firstImg.src = getFrameSrc(0);
      frames[0] = firstImg;
      firstImg.onload = () => {
        if (lastDrawnIndex === -1) {
          drawCover(firstImg);
          lastDrawnIndex = 0;
        }
      };

      for (let i = 1; i < TOTAL_FRAMES; i++) {
        const img = new Image();
        img.src = getFrameSrc(i);
        frames[i] = img;
      }

      window.addEventListener('scroll', updateScrollFrame, { passive: true });
      window.addEventListener('resize', () => {
        resizeCanvas();
        updateScrollFrame();
      }, { passive: true });
    }

    /* ==========================================================================
       2. NAWIGACJA MOBILNA
       ========================================================================== */
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileNavPanel = document.getElementById('mobile-nav-panel');

    function closeMobileMenu() {
      if (mobileNavPanel && mobileNavPanel.classList.contains('open')) {
        mobileNavPanel.classList.remove('open');
        mobileNavPanel.setAttribute('aria-hidden', 'true');
        if (mobileMenuBtn) {
          mobileMenuBtn.setAttribute('aria-expanded', 'false');
        }
      }
    }

    if (mobileMenuBtn && mobileNavPanel) {
      mobileNavPanel.setAttribute('aria-hidden', 'true');

      mobileMenuBtn.addEventListener('click', () => {
        const isOpen = mobileNavPanel.classList.contains('open');
        mobileNavPanel.classList.toggle('open');
        mobileNavPanel.setAttribute('aria-hidden', isOpen ? 'true' : 'false');
        mobileMenuBtn.setAttribute('aria-expanded', !isOpen ? 'true' : 'false');
      });

      // Zamknięcie po kliknięciu poza nagłówek
      document.addEventListener('click', (e) => {
        if (mobileNavPanel.classList.contains('open') && !e.target.closest('.site-header')) {
          closeMobileMenu();
        }
      });

      // Zamknięcie klawiszem Escape
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && mobileNavPanel.classList.contains('open')) {
          closeMobileMenu();
          mobileMenuBtn.focus();
        }
      });
    }

    function initHeroCoinHover() {
      const heroTarget = document.getElementById('hero-logo-target');
      if (!heroTarget || heroTarget.dataset.hoverBound === 'true') return;
      heroTarget.dataset.hoverBound = 'true';

      const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
      if (!canHover || prefersReducedMotion) return;

      const coin = heroTarget.querySelector('.coin-3d');
      const sheens = heroTarget.querySelectorAll('.coin-sheen');
      if (!coin) return;

      let isSpinning = false;
      heroTarget.addEventListener('pointerenter', async () => {
        if (isSpinning) return;
        isSpinning = true;

        const easing = 'cubic-bezier(0.23, 1, 0.32, 1)';
        const spinAnim = coin.animate(
          [
            { transform: 'rotateY(0deg)' },
            { transform: 'rotateY(360deg)' }
          ],
          { duration: 950, easing }
        );

        sheens.forEach(sheen => {
          sheen.animate(
            [
              { transform: 'translateX(-120%)' },
              { transform: 'translateX(120%)' }
            ],
            { duration: 950, easing }
          );
        });

        try {
          await spinAnim.finished;
        } catch (_) {
          // Ignore cancelled animation
        }
        isSpinning = false;
      });
    }

    initHeroCoinHover();

    /* ==========================================================================
       3. LOGIKA DEDYKOWANA PODSTRONOM (Formularz kontaktowy, metody kontaktu itp.)
       ========================================================================== */
    function escapeHtml(str) {
      return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
    }

    function initPageSpecificFeatures() {
      initHeroCoinHover();
      updateScrollFrame();

      // Preselekcja usługi w formularzu kontaktowym (index.html)
      const serviceSelect = document.getElementById('contact-service');
      if (serviceSelect) {
        const urlParams = new URLSearchParams(window.location.search);
        const selectedZabieg = urlParams.get('zabieg');

        const serviceMap = {
          'kobido': 'kobido',
          'korugi': 'korugi',
          'zoga-face': 'zoga-face',
          'akupunktura': 'akupunktura',
          'transbukalny': 'transbukalny',
          'pomoc': 'pomoc'
        };

        if (selectedZabieg && serviceMap[selectedZabieg]) {
          serviceSelect.value = serviceMap[selectedZabieg];
        }
      }

      // Przełączanie metody kontaktu (telefon / e-mail)
      const methodRadios = document.querySelectorAll('input[name="contact-method"]');
      const phoneGroup = document.getElementById('phone-group');
      const emailGroup = document.getElementById('email-group');
      const nameInput = document.getElementById('contact-name');
      const phoneInput = document.getElementById('contact-phone');
      const emailInput = document.getElementById('contact-email');

      if (methodRadios.length > 0 && phoneGroup && emailGroup) {
        methodRadios.forEach(radio => {
          radio.addEventListener('change', () => {
            if (radio.value === 'phone') {
              phoneGroup.style.display = 'block';
              emailGroup.style.display = 'none';
              if (phoneInput) phoneInput.required = true;
              if (emailInput) {
                emailInput.required = false;
                emailInput.removeAttribute('aria-invalid');
              }
            } else {
              phoneGroup.style.display = 'none';
              emailGroup.style.display = 'block';
              if (phoneInput) {
                phoneInput.required = false;
                phoneInput.removeAttribute('aria-invalid');
              }
              if (emailInput) emailInput.required = true;
            }
          });
        });
      }

      // Obsługa wysyłki formularza zapytania
      const enquiryForm = document.getElementById('enquiry-form');
      const formFeedback = document.getElementById('form-feedback');

      [nameInput, phoneInput, emailInput].forEach(input => {
        if (!input) return;
        input.addEventListener('input', () => {
          if (input.value.trim()) {
            input.removeAttribute('aria-invalid');
          }
        });
      });

      if (enquiryForm) {
        enquiryForm.addEventListener('submit', (e) => {
          e.preventDefault();

          const submitBtn = enquiryForm.querySelector('button[type="submit"]');
          const nameVal = nameInput?.value.trim();
          const methodVal = document.querySelector('input[name="contact-method"]:checked')?.value;
          const activeContactInput = methodVal === 'email' ? emailInput : phoneInput;
          const contactVal = activeContactInput?.value.trim();
          const isEmailInvalid = methodVal === 'email' && activeContactInput && !activeContactInput.checkValidity();
          const serviceVal = serviceSelect ? serviceSelect.options[serviceSelect.selectedIndex].text : '';

          if (!nameVal || !contactVal || isEmailInvalid) {
            if (!nameVal && nameInput) {
              nameInput.setAttribute('aria-invalid', 'true');
            }
            if ((!contactVal || isEmailInvalid) && activeContactInput) {
              activeContactInput.setAttribute('aria-invalid', 'true');
            }

            if (formFeedback) {
              formFeedback.className = 'form-feedback-box error';
              formFeedback.textContent = isEmailInvalid && contactVal
                ? 'Proszę wpisać poprawny adres e-mail.'
                : 'Proszę uzupełnić imię oraz wybraną formę kontaktu.';
              formFeedback.style.display = 'block';
            }

            const firstInvalid = !nameVal ? nameInput : activeContactInput;
            if (firstInvalid) firstInvalid.focus();
            return;
          }

          // Stan ładowania
          if (submitBtn) {
            submitBtn.disabled = true;
            submitBtn.textContent = 'Przesyłanie zapytania...';
          }

          setTimeout(() => {
            if (submitBtn) {
              submitBtn.disabled = false;
              submitBtn.textContent = 'Zapytaj o termin';
            }

            if (formFeedback) {
              formFeedback.className = 'form-feedback-box success';
              formFeedback.innerHTML = `
                <strong>Dziękuję za wiadomość, ${escapeHtml(nameVal)}!</strong><br>
                Twoje zapytanie dotyczące <em>${escapeHtml(serviceVal)}</em> zostało pomyślnie przyjęte.<br>
                Skontaktuję się z Tobą telefonicznie lub mailowo pod wskazanym adresem/numerem, aby wspólnie ustalić i potwierdzić dogodny termin wizyty w studio w Lubinie.<br>
                <span style="font-size: 13px; margin-top: 6px; display: inline-block; opacity: 0.85;">(Pamiętaj: termin wymaga osobistego potwierdzenia dostępności).</span>
              `;
              formFeedback.style.display = 'block';
              formFeedback.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            }

            enquiryForm.reset();
            if (phoneGroup && emailGroup) {
              phoneGroup.style.display = 'block';
              emailGroup.style.display = 'none';
            }
          }, 600);
        });
      }
    }

    initPageSpecificFeatures();

    /* ==========================================================================
       4. SUPER SMOOTH PAGE TRANSITIONS (Bez przeładowywania tła wideo)
       ========================================================================== */
    function updateActiveNavLinks(targetPath) {
      let pageName = targetPath.split('/').pop() || 'index.html';
      if (pageName === '') pageName = 'index.html';

      document.querySelectorAll('.main-nav a, .mobile-nav-panel a').forEach(link => {
        const linkHref = link.getAttribute('href');
        if (!linkHref) return;
        const cleanHref = linkHref.split('#')[0].split('?')[0].split('/').pop();
        if (cleanHref === pageName) {
          link.classList.add('active');
          link.setAttribute('aria-current', 'page');
        } else {
          link.classList.remove('active');
          link.removeAttribute('aria-current');
        }
      });
    }

    async function navigateTo(targetUrlStr, pushToHistory = true) {
      const mainEl = document.querySelector('main');
      if (!mainEl) {
        window.location.href = targetUrlStr;
        return;
      }

      closeMobileMenu();

      const targetUrl = new URL(targetUrlStr, window.location.href);

      // Płynne wygaszanie aktualnej treści
      mainEl.classList.add('page-transitioning');

      try {
        const response = await fetch(targetUrl.href);
        if (!response.ok) {
          throw new Error(`Fetch error: ${response.status}`);
        }

        const htmlText = await response.text();
        const parser = new DOMParser();
        const newDoc = parser.parseFromString(htmlText, 'text/html');
        const newMain = newDoc.querySelector('main');

        if (!newMain) {
          throw new Error('No <main> found in destination');
        }

        // Czekamy krótki czas na płynne wygaszenie treści (200ms)
        await new Promise(resolve => setTimeout(resolve, 200));

        // Podmieniamy zawartość <main> bez naruszania globalnego tła wideo
        mainEl.innerHTML = newMain.innerHTML;
        mainEl.className = newMain.className;

        // Aktualizacja tytułu karty przeglądarki
        document.title = newDoc.title;

        // Aktualizacja historii przeglądarki
        if (pushToHistory) {
          window.history.pushState({ path: targetUrl.href }, '', targetUrl.href);
        }

        // Aktualizacja aktywnego linku w menu
        updateActiveNavLinks(targetUrl.pathname);

        // Przewinięcie strony: do kotwicy lub do samej góry
        if (targetUrl.hash) {
          const hashEl = document.querySelector(targetUrl.hash);
          if (hashEl) {
            hashEl.scrollIntoView({ behavior: 'smooth' });
          } else {
            window.scrollTo({ top: 0, behavior: 'instant' });
          }
        } else {
          window.scrollTo({ top: 0, behavior: 'instant' });
        }

        // Inicjalizacja komponentów nowej strony (formularz, przyciski animacji)
        initPageSpecificFeatures();

        // Płynne pojawienie się nowej treści
        requestAnimationFrame(() => {
          mainEl.classList.remove('page-transitioning');
        });

      } catch (err) {
        console.warn('Błąd płynnej nawigacji, przeładowanie standardowe:', err);
        window.location.href = targetUrlStr;
      }
    }

    // Przechwytywanie kliknięć w linki wewnętrzne
    document.addEventListener('click', (e) => {
      const link = e.target.closest('a');
      if (!link) return;

      // Zignoruj kliknięcia ze specjalnymi klawiszami (otwarcie w nowej karcie)
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;

      const href = link.getAttribute('href');
      if (!href) return;

      // Zignoruj protokoły zewnętrzne i odnośniki w nowym oknie
      if (href.startsWith('mailto:') || href.startsWith('tel:') || href.startsWith('javascript:')) return;
      if (link.target === '_blank') return;

      const targetUrl = new URL(href, window.location.href);

      // Zignoruj domeny zewnętrzne
      if (targetUrl.origin !== window.location.origin) return;

      // Jeśli link prowadzi do tej samej strony i tylko do kotwicy (np. #formularz na kontakt.html)
      const currentCleanPath = window.location.pathname.replace(/\/$/, '') || '/index.html';
      const targetCleanPath = targetUrl.pathname.replace(/\/$/, '') || '/index.html';

      if (currentCleanPath === targetCleanPath && targetUrl.hash) {
        closeMobileMenu();
        const hashEl = document.querySelector(targetUrl.hash);
        if (hashEl) {
          e.preventDefault();
          hashEl.scrollIntoView({ behavior: 'smooth' });
          window.history.pushState(null, '', targetUrl.href);
        }
        return;
      }

      // Wszystkie pozostałe linki wewnętrzne (.html) podlegają płynnemu przejściu SPA
      e.preventDefault();
      navigateTo(targetUrl.href, true);
    });

    // Obsługa przycisków wstecz / dalej w przeglądarce
    window.addEventListener('popstate', () => {
      navigateTo(window.location.href, false);
    });

  });
})();
