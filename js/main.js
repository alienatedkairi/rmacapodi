/**
 * Minimalist Portfolio — Interactive Behavior & Rendering
 * Pure vanilla ES6+ with zero external runtime dependencies.
 */

(function () {
  'use strict';

  const data = window.PORTFOLIO_DATA;
  if (!data) return;

  // --------------------------------------------------------------------------
  // DOM Helpers
  // --------------------------------------------------------------------------
  const qs = (sel, root = document) => root.querySelector(sel);
  const qsa = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function createArrowIcon() {
    const svgNS = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(svgNS, 'svg');
    svg.setAttribute('width', '15');
    svg.setAttribute('height', '15');
    svg.setAttribute('viewBox', '0 0 16 16');
    svg.setAttribute('fill', 'none');
    svg.setAttribute('aria-hidden', 'true');

    const path = document.createElementNS(svgNS, 'path');
    path.setAttribute('d', 'M3.5 8H12.5M12.5 8L8.5 4M12.5 8L8.5 12');
    path.setAttribute('stroke', 'currentColor');
    path.setAttribute('stroke-width', '1.5');
    path.setAttribute('stroke-linecap', 'round');
    path.setAttribute('stroke-linejoin', 'round');
    svg.appendChild(path);
    return svg;
  }

  function mountMediaOrPlaceholder(container, imageSrc, altText, fallbackNode, options = {}) {
    const src = typeof imageSrc === 'string' ? imageSrc.trim() : '';
    if (!src) {
      container.classList.add('project-placeholder');
      container.appendChild(fallbackNode);
      return;
    }

    container.classList.remove('project-placeholder');
    const img = el('img', options.imgClass || '');
    img.src = src;
    img.alt = altText;
    if (options.width) img.width = options.width;
    if (options.height) img.height = options.height;
    if (options.lazy) img.loading = 'lazy';

    img.addEventListener('error', () => {
      container.innerHTML = '';
      container.classList.add('project-placeholder');
      container.appendChild(fallbackNode);
    });

    container.innerHTML = '';
    container.appendChild(img);
  }

  // --------------------------------------------------------------------------
  // 1. Hydrate Profile Text & Portrait Media
  // --------------------------------------------------------------------------
  function hydrateProfile() {
    const portraitSlot = qs('#portrait-slot');
    if (portraitSlot && data.profile.portraitImage) {
      const fallback = portraitSlot.firstElementChild
        ? portraitSlot.firstElementChild.cloneNode(true)
        : el('div', 'portrait-placeholder project-placeholder');
      mountMediaOrPlaceholder(
        portraitSlot,
        data.profile.portraitImage,
        `Portrait of ${data.profile.name}`,
        fallback,
        { imgClass: 'portrait-img', width: 640, height: 780 }
      );
    }

    const yearEl = qs('#copyright-year');
    if (yearEl) {
      const year = String(new Date().getFullYear());
      yearEl.textContent = year;
      yearEl.setAttribute('datetime', year);
    }

    renderSocials();
  }

  function renderSocials() {
    const { socials } = data.profile;
    const contactSocials = qs('#contact-socials');
    const footerSocials = qs('#footer-socials');

    if (contactSocials) {
      contactSocials.innerHTML = '';
      socials.forEach((s) => {
        const li = el('li');
        const a = el('a', 'social-pill', s.name);
        a.href = s.url;
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
        li.appendChild(a);
        contactSocials.appendChild(li);
      });
    }

    if (footerSocials) {
      footerSocials.innerHTML = '';
      socials.forEach((s) => {
        const li = el('li');
        const a = el('a', 'footer-social-link', s.name);
        a.href = s.url;
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
        li.appendChild(a);
        footerSocials.appendChild(li);
      });
    }
  }

  // --------------------------------------------------------------------------
  // 2. Render Skills (Dot Indicators)
  // --------------------------------------------------------------------------
  function renderSkills() {
    const grid = qs('#skills-grid');
    if (!grid) return;
    grid.innerHTML = '';

    data.skillCategories.forEach((cat, idx) => {
      const card = el('article', 'skill-card reveal');
      if (idx % 2 === 1) card.classList.add('reveal-delay-1');

      const head = el('div', 'skill-card-head');
      head.appendChild(el('h3', 'skill-card-title', cat.title));
      head.appendChild(el('span', 'skill-card-index', cat.index));
      card.appendChild(head);

      card.appendChild(el('p', 'skill-card-desc', cat.description));

      const list = el('ul', 'skill-list');
      cat.items.forEach((item) => {
        const li = el('li', 'skill-item');
        li.appendChild(el('span', 'skill-name', item.name));

        const meter = el('div', 'skill-meter');
        meter.setAttribute('aria-label', `${item.name}: ${item.label} (${item.level} of 5)`);

        meter.appendChild(el('span', 'skill-level-label', item.label));

        const dots = el('span', 'skill-dots');
        dots.setAttribute('aria-hidden', 'true');
        for (let i = 1; i <= 5; i += 1) {
          const dot = el('span', i <= item.level ? 'skill-dot is-filled' : 'skill-dot');
          dots.appendChild(dot);
        }
        meter.appendChild(dots);
        li.appendChild(meter);
        list.appendChild(li);
      });
      card.appendChild(list);

      if (Array.isArray(cat.tags) && cat.tags.length) {
        const tagsWrap = el('div', 'skill-tags');
        cat.tags.forEach((t) => tagsWrap.appendChild(el('span', 'tag', t)));
        card.appendChild(tagsWrap);
      }

      grid.appendChild(card);
    });
  }

  // --------------------------------------------------------------------------
  // 3. Render & Filter Projects
  // --------------------------------------------------------------------------
  let activeCategory = 'featured';

  function renderProjectFilters() {
    const tabsRoot = qs('#project-filters');
    if (!tabsRoot) return;
    tabsRoot.innerHTML = '';

    data.projectCategories.forEach((cat) => {
      const btn = el('button', 'filter-tab', cat.label);
      btn.type = 'button';
      btn.setAttribute('role', 'tab');
      btn.setAttribute('aria-selected', String(cat.id === activeCategory));
      btn.dataset.category = cat.id;

      btn.addEventListener('click', () => {
        if (activeCategory === cat.id) return;
        activeCategory = cat.id;
        qsa('.filter-tab', tabsRoot).forEach((t) => {
          t.setAttribute('aria-selected', String(t.dataset.category === activeCategory));
        });
        renderProjects();
      });

      tabsRoot.appendChild(btn);
    });
  }

  function createProjectPlaceholder(project) {
    const wrap = el('div', 'placeholder-inner');
    wrap.appendChild(el('span', 'placeholder-code', `${project.index} // PLACEHOLDER`));
    wrap.appendChild(el('span', 'placeholder-label', project.placeholderLabel || 'Project Preview Placeholder'));
    wrap.appendChild(el('span', 'placeholder-sub', project.categoryLabel));
    return wrap;
  }

  function renderProjects() {
    const grid = qs('#projects-grid');
    if (!grid) return;
    grid.innerHTML = '';

    const filtered = data.projects.filter((p) => {
      if (activeCategory === 'all') return true;
      if (activeCategory === 'featured') return p.featured;
      return p.category === activeCategory;
    });

    filtered.forEach((project, idx) => {
      const card = el('article', 'project-card reveal is-visible');
      card.style.transitionDelay = `${Math.min(idx * 45, 220)}ms`;

      const thumb = el('figure', 'project-thumb');
      thumb.setAttribute('aria-label', `${project.title} preview`);
      mountMediaOrPlaceholder(
        thumb,
        project.image,
        `${project.title} preview`,
        createProjectPlaceholder(project),
        { width: 720, height: 480, lazy: true }
      );
      card.appendChild(thumb);

      const body = el('div', 'project-body');

      const meta = el('div', 'project-meta');
      meta.appendChild(el('span', '', `${project.index} · ${project.categoryLabel}`));
      meta.appendChild(el('span', '', project.year));
      body.appendChild(meta);

      body.appendChild(el('h3', 'project-title', project.title));
      body.appendChild(el('p', 'project-desc', project.description));

      const techWrap = el('div', 'project-tech');
      project.tech.forEach((t) => techWrap.appendChild(el('span', 'tag', t)));
      body.appendChild(techWrap);

      const footer = el('div', 'project-footer');
      const linkBtn = el('button', 'project-link', 'View Case Study');
      linkBtn.type = 'button';
      linkBtn.appendChild(createArrowIcon());
      linkBtn.addEventListener('click', () => openProjectModal(project, linkBtn));
      footer.appendChild(linkBtn);

      body.appendChild(footer);
      card.appendChild(body);
      grid.appendChild(card);
    });
  }

  // --------------------------------------------------------------------------
  // 4. Accessible Case Study Modal
  // --------------------------------------------------------------------------
  const modal = qs('#detail-modal');
  const modalBody = qs('#modal-body');
  const modalEyebrow = qs('#modal-eyebrow');
  const modalCloseBtn = qs('#modal-close');
  let lastFocusedTrigger = null;

  function openProjectModal(project, trigger) {
    if (!modal || !modalBody) return;
    lastFocusedTrigger = trigger || document.activeElement;

    modalEyebrow.textContent = `${project.index} // ${project.categoryLabel}`;
    modalBody.innerHTML = '';

    const fig = el('figure', 'modal-figure');
    fig.setAttribute('aria-label', `${project.title} preview`);
    mountMediaOrPlaceholder(
      fig,
      project.image,
      `${project.title} preview`,
      createProjectPlaceholder(project),
      { width: 720, height: 480 }
    );
    modalBody.appendChild(fig);

    const title = el('h3', 'modal-title', project.title);
    title.id = 'modal-title';
    modalBody.appendChild(title);

    const details = el('dl', 'modal-details-grid');
    [
      { label: 'Role', value: project.role },
      { label: 'Year', value: project.year },
      { label: 'Stack', value: project.tech.join(', ') }
    ].forEach((d) => {
      const wrap = el('div', 'modal-detail');
      wrap.appendChild(el('dt', '', d.label));
      wrap.appendChild(el('dd', '', d.value));
      details.appendChild(wrap);
    });
    modalBody.appendChild(details);

    modalBody.appendChild(el('p', 'modal-copy', project.overview));

    if (Array.isArray(project.outcomes) && project.outcomes.length) {
      const list = el('ul', 'modal-outcomes');
      project.outcomes.forEach((item) => list.appendChild(el('li', '', item)));
      modalBody.appendChild(list);
    }

    const actions = el('div', 'modal-actions');
    const inquireBtn = el('a', 'btn btn-primary', 'Discuss Similar Work');
    inquireBtn.href = project.liveUrl || '#contact';
    inquireBtn.addEventListener('click', closeModal);
    actions.appendChild(inquireBtn);

    if (project.repoUrl) {
      const repoBtn = el('a', 'btn btn-outline', 'GitHub Profile');
      repoBtn.href = project.repoUrl;
      repoBtn.target = '_blank';
      repoBtn.rel = 'noopener noreferrer';
      actions.appendChild(repoBtn);
    }
    modalBody.appendChild(actions);

    showModal();
  }

  function showModal() {
    if (!modal) return;
    if (typeof modal.showModal === 'function') {
      if (!modal.open) modal.showModal();
    } else {
      modal.setAttribute('open', '');
    }
    document.body.style.overflow = 'hidden';
    modalCloseBtn.focus();
  }

  function closeModal() {
    if (!modal) return;
    if (typeof modal.close === 'function') {
      if (modal.open) modal.close();
    } else {
      modal.removeAttribute('open');
    }
    document.body.style.overflow = '';
    if (lastFocusedTrigger && typeof lastFocusedTrigger.focus === 'function') {
      lastFocusedTrigger.focus();
    }
  }

  function setupModalEvents() {
    if (!modal || !modalCloseBtn) return;
    modalCloseBtn.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
    modal.addEventListener('close', () => {
      document.body.style.overflow = '';
      if (lastFocusedTrigger && typeof lastFocusedTrigger.focus === 'function') {
        lastFocusedTrigger.focus();
      }
    });
  }

  // --------------------------------------------------------------------------
  // 6. Header Scroll State, Mobile Menu & Scroll Spy
  // --------------------------------------------------------------------------
  function setupNavigation() {
    const header = qs('.site-header');
    const menuToggle = qs('#menu-toggle');
    const mobileMenu = qs('#mobile-menu');
    const mobileLinks = qsa('.mobile-nav-link');

    const onScroll = () => {
      if (!header) return;
      header.classList.toggle('is-scrolled', window.scrollY > 12);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    if (menuToggle && mobileMenu) {
      const setMenuState = (open) => {
        menuToggle.setAttribute('aria-expanded', String(open));
        menuToggle.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
        mobileMenu.hidden = !open;
      };

      menuToggle.addEventListener('click', () => {
        const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
        setMenuState(!isOpen);
      });

      mobileLinks.forEach((link) => {
        link.addEventListener('click', () => setMenuState(false));
      });

      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !mobileMenu.hidden) {
          setMenuState(false);
          menuToggle.focus();
        }
      });
    }

    // Active section highlight via IntersectionObserver
    const navLinks = qsa('.nav-link');
    const sections = qsa('main section[id]');
    if ('IntersectionObserver' in window && sections.length && navLinks.length) {
      const spy = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const id = entry.target.getAttribute('id');
            navLinks.forEach((link) => {
              link.classList.toggle('is-active', link.getAttribute('href') === `#${id}`);
            });
          });
        },
        { rootMargin: '-35% 0px -55% 0px' }
      );
      sections.forEach((s) => spy.observe(s));
    }
  }

  // --------------------------------------------------------------------------
  // 7. Reveal Animations
  // --------------------------------------------------------------------------
  function setupRevealAnimations() {
    const revealEls = qsa('.reveal');
    if (!revealEls.length) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !('IntersectionObserver' in window)) {
      revealEls.forEach((node) => node.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );

    revealEls.forEach((node) => observer.observe(node));
  }

  // --------------------------------------------------------------------------
  // 8. Copy Email & Accessible Contact Form
  // --------------------------------------------------------------------------
  function setupContactInteractions() {
    const getContactEmail = () => {
      const link = qs('#direct-email-link');
      return link && link.textContent ? link.textContent.trim() : data.profile.email;
    };

    const copyBtn = qs('#copy-email-btn');
    if (copyBtn) {
      copyBtn.addEventListener('click', async () => {
        const email = getContactEmail();
        try {
          await navigator.clipboard.writeText(email);
          copyBtn.textContent = 'Copied';
        } catch {
          const temp = el('input');
          temp.value = email;
          document.body.appendChild(temp);
          temp.select();
          document.execCommand('copy');
          document.body.removeChild(temp);
          copyBtn.textContent = 'Copied';
        }
        window.setTimeout(() => {
          copyBtn.textContent = 'Copy';
        }, 2000);
      });
    }

    const form = qs('#contact-form');
    if (!form) return;

    const nameInput = qs('#contact-name', form);
    const emailInput = qs('#contact-email', form);
    const messageInput = qs('#contact-message', form);
    const topicSelect = qs('#contact-topic', form);
    const statusBox = qs('#form-status', form);

    const setError = (input, errorId, msg) => {
      const errNode = qs(`#${errorId}`, form);
      if (msg) {
        input.setAttribute('aria-invalid', 'true');
        if (errNode) errNode.textContent = msg;
      } else {
        input.removeAttribute('aria-invalid');
        if (errNode) errNode.textContent = '';
      }
    };

    [
      [nameInput, 'error-name'],
      [emailInput, 'error-email'],
      [messageInput, 'error-message']
    ].forEach(([input, errId]) => {
      if (!input) return;
      input.addEventListener('input', () => setError(input, errId, ''));
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (statusBox) statusBox.hidden = true;

      const nameVal = nameInput.value.trim();
      const emailVal = emailInput.value.trim();
      const messageVal = messageInput.value.trim();
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      let hasError = false;

      if (nameVal.length < 2) {
        setError(nameInput, 'error-name', 'Please enter your name.');
        hasError = true;
      } else {
        setError(nameInput, 'error-name', '');
      }

      if (!emailPattern.test(emailVal)) {
        setError(emailInput, 'error-email', 'Please enter a valid email address.');
        hasError = true;
      } else {
        setError(emailInput, 'error-email', '');
      }

      if (messageVal.length < 10) {
        setError(messageInput, 'error-message', 'Please write a brief message (at least 10 characters).');
        hasError = true;
      } else {
        setError(messageInput, 'error-message', '');
      }

      if (hasError) {
        const firstInvalid = qs('[aria-invalid="true"]', form);
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      /* To connect a real backend (e.g., Formspree / Basin / custom PHP endpoint):
         replace this block with fetch(endpoint, { method: 'POST', body: new FormData(form) }) */
      const topicVal = topicSelect ? topicSelect.value : 'General Inquiry';
      if (statusBox) {
        statusBox.textContent = `Thank you, ${nameVal}. Your message regarding "${topicVal}" has been prepared—reach out directly at ${getContactEmail()} anytime.`;
        statusBox.hidden = false;
      }
      form.reset();
    });
  }

  // --------------------------------------------------------------------------
  // 9. Theme Switch (Dark / Pure Black Default <-> Light Mode)
  // --------------------------------------------------------------------------
  function setupThemeSwitch() {
    const toggleBtn = qs('#theme-toggle');
    const themeMeta = qs('#theme-color-meta');

    const applyTheme = (theme) => {
      const isLight = theme === 'light';
      document.documentElement.setAttribute('data-theme', theme);
      if (themeMeta) {
        themeMeta.setAttribute('content', isLight ? '#fafaf8' : '#000000');
      }
      if (toggleBtn) {
        toggleBtn.setAttribute('aria-checked', String(isLight));
        toggleBtn.setAttribute('aria-label', isLight ? 'Switch to dark mode' : 'Switch to light mode');
      }
    };

    const initialTheme = document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
    applyTheme(initialTheme);

    if (toggleBtn) {
      toggleBtn.addEventListener('click', () => {
        const current = document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
        const next = current === 'light' ? 'dark' : 'light';
        applyTheme(next);
        try {
          localStorage.setItem('kairi-theme', next);
        } catch {
          /* ignore storage restrictions */
        }
      });
    }
  }

  // --------------------------------------------------------------------------
  // Initialize
  // --------------------------------------------------------------------------
  setupThemeSwitch();
  hydrateProfile();
  renderSkills();
  renderProjectFilters();
  renderProjects();
  setupModalEvents();
  setupNavigation();
  setupRevealAnimations();
  setupContactInteractions();
})();
