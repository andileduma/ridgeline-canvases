/* Ridgeline Studio interactive controls. Vanilla JS. No external dependencies. */

(function () {
  // Mobile navigation drawer
  const menuBtn = document.getElementById('menu-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');

  function setDrawer(open) {
    if (!mobileDrawer || !menuBtn) return;
    mobileDrawer.classList.toggle('open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.textContent = open ? '✕' : '☰';
  }

  if (menuBtn && mobileDrawer) {
    menuBtn.addEventListener('click', () => {
      setDrawer(!mobileDrawer.classList.contains('open'));
    });
    mobileDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setDrawer(false));
    });
  }

  // Work index filter pills
  const filterPills = document.querySelectorAll('.filter-pill');
  const workCards = document.querySelectorAll('.work-grid .work-card');

  filterPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      const filter = pill.dataset.filter;
      filterPills.forEach((p) => p.classList.remove('active'));
      pill.classList.add('active');

      workCards.forEach((card) => {
        const type = card.dataset.type;
        const show = filter === 'all' || type === filter;
        card.classList.toggle('hidden-card', !show);
      });
    });
  });

  // Audience tabs
  const audienceTabs = document.querySelectorAll('.audience-tab');
  const audiencePanels = document.querySelectorAll('.audience-panel');

  audienceTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.audience;
      audienceTabs.forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');
      audiencePanels.forEach((panel) => {
        panel.classList.toggle('active', panel.dataset.audience === target);
      });
    });
  });

  // Interactive enquiry desk sample replies
  const scenarios = {
    family: {
      route: 'Sorted to: Private Sales Desk + Plain English Rule Answer',
      timing: 'Replied in 1 min 18 sec · Sunday 19:42',
      subject: 'Your question on pets, school runs, and viewing the estate',
      body:
        'Good evening Sarah,\n\nThank you for writing to us. Yes, two family dogs are welcomed per residence, provided the garden is enclosed in line with our simple perimeter guideline. You also asked about build timelines: owners have 24 months from transfer to commence construction.\n\nOur senior sales consultant has your note and preferred Saturday morning window ready, and will confirm your private gate pass first thing tomorrow.',
      followup:
        'Day 1 lifestyle note: shares morning trail routes and nearby independent school drive times. Day 2 note: invites a quiet Saturday coffee at the clubhouse.'
    },
    viewing: {
      route: 'Sorted to: Accredited Sales Agent (Pre Briefed)',
      timing: 'Replied in 54 sec · Tuesday 20:15',
      subject: 'Your private viewing request for a north facing family stand',
      body:
        'Good evening David,\n\nWe have received your enquiry for a four bedroom family home or north facing stand overlooking the valley. Because our office is closed for the evening, we have reserved a brief for our sales desk so they can confirm your Thursday afternoon viewing as soon as the doors open at 08:00.\n\nIn the meantime, here is a clear summary of current monthly levies and what they cover: security, trail maintenance, and estate landscaping.',
      followup:
        'Day 1 lifestyle note: highlights golden hour views and estate security overview. Day 2 note: gentle check in with two open viewing slots.'
    },
    architect: {
      route: 'Sorted to: HOA and Architectural Review Desk',
      timing: 'Replied in 1 min 05 sec · Thursday 11:20',
      subject: 'Roof pitch, natural stone palette, and plan submission steps',
      body:
        'Hello Michael,\n\nThank you for reaching out regarding Stand 42. Rather than sending a 60 MB archive to sift through, here are the three points you asked for: double pitched roofs between 22° and 30° in muted charcoal, natural stone or warm limewash facades, and plan submission cut off on the first Tuesday of each month.\n\nYour message has been routed straight to our architectural compliance coordinator so reception did not have to forward it by hand.',
      followup:
        'No sales follow up triggered. Cleanly separated from home buyer communications so your compliance desk stays focused.'
    }
  };

  const scenarioBtns = document.querySelectorAll('.scenario-btn');
  const routeEl = document.getElementById('desk-route');
  const timingEl = document.getElementById('desk-timing');
  const subjectEl = document.getElementById('desk-subject');
  const bodyEl = document.getElementById('desk-body');
  const followupEl = document.getElementById('desk-followup');

  function renderScenario(key) {
    const s = scenarios[key];
    if (!s || !routeEl) return;
    routeEl.textContent = s.route;
    timingEl.textContent = s.timing;
    subjectEl.textContent = s.subject;
    bodyEl.textContent = s.body;
    followupEl.textContent = s.followup;
  }

  scenarioBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      scenarioBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      renderScenario(btn.dataset.scenario);
    });
  });

  // FAQ accordion
  document.querySelectorAll('.faq-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      const isOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item').forEach((i) => i.classList.remove('open'));
      if (!isOpen) item.classList.add('open');
    });
  });

  // Case study, journal and legal modal
  const modal = document.getElementById('site-modal');
  const modalBody = document.getElementById('modal-body');
  const modalClose = document.getElementById('modal-close');

  const modalEntries = {
    'klipdrift': {
      kind: 'concept',
      badge: 'Live Ridgeline concept · Blueprint 01',
      title: 'Klipdrift Links and Country Club',
      image: 'https://andileduma.github.io/klipdrift-links/images/hero-fairway.jpg',
      secondaryImage: 'https://andileduma.github.io/klipdrift-links/images/fairway-villa.jpg',
      facts: [
        ['Estate archetype', 'Golf and Coastal Estuary Country Club'],
        ['Setting', '420 Hectares, KwaZulu Natal'],
        ['Live build', '5 pages with architectural floor plans']
      ],
      intro: 'Wake up closer to the game you love, inside a sanctuary your whole family belongs to. Klipdrift Links and Country Club is a complete five page concept website covering Golf Living, Family and Nature, Residences with realistic floor plans, and Club and HOA governance.',
      before: 'Established golf estates often feel like member scorecard portals, mixing restaurant bookings, tee times, and home buyer enquiries in one reception inbox while leaving families guessing about non golf life.',
      solved: 'The site opens with dawn links fairways, warm stone clubhouse terraces, and estuary wetland trails before showing residence floor plans with clear room sizes and material palettes. Enquiries separate non resident golf membership from home buyers immediately, answer architectural guidelines in plain English, and follow up with a Day 1 lifestyle note.',
      last: 'After a couple of weeks, home buyers are no longer queued behind tee time and restaurant requests, architectural questions are answered clearly on first contact, and the sales desk starts each morning with pre briefed private viewings.',
      liveUrl: 'https://andileduma.github.io/klipdrift-links/'
    },
    'oakhaven': {
      kind: 'concept',
      badge: 'Live Ridgeline concept · Blueprint 02',
      title: 'Oakhaven Farmstead and Agrihood',
      image: 'https://andileduma.github.io/oakhaven-farmstead/images/hero-paddocks.jpg',
      secondaryImage: 'https://andileduma.github.io/oakhaven-farmstead/images/barn-homestead.jpg',
      facts: [
        ['Estate archetype', 'Farmstead and Equestrian Working Agrihood'],
        ['Setting', '580 Hectares, Winelands and Midlands Valley'],
        ['Live build', '5 pages with guided homestead enquiry']
      ],
      intro: 'Room to breathe, harvest, and ride, where childhood and country living unfold across open sky. Oakhaven Farmstead and Agrihood is a rebuilt five page concept website spanning Orchards and Trails, Life Here, Homesteads, and Architect and HOA clarity.',
      before: 'Country and equestrian estates sell space and serenity, yet static brochures leave relocating families guessing about stabling, borehole water, barn building palettes, and daily drives to independent schools.',
      solved: 'A calm editorial narrative walks families through morning paddock rides, seasonal orchards, and valley life before presenting available homestead stands. Equestrian stabling and barn style building questions are answered in plain English, buyers route straight to Sales, stabling queries go to the Farm Manager, and Sunday family viewing requests are captured cleanly.',
      last: 'After a couple of weeks, fewer repetitive rule questions reach the farm manager, clearer barn guidance reduces email back and forth, and Sunday viewing requests greet the sales team first thing on Monday.',
      liveUrl: 'https://andileduma.github.io/oakhaven-farmstead/'
    },
    'atelier44': {
      kind: 'concept',
      badge: 'Live Ridgeline concept · Blueprint 04',
      title: 'Atelier 44 Residences',
      image: 'https://andileduma.github.io/atelier-44-residences/images/hero-precinct-dusk.jpg',
      secondaryImage: 'https://andileduma.github.io/atelier-44-residences/images/level-sky-penthouse.jpg',
      facts: [
        ['Estate archetype', 'Apartment Complex and Urban Precinct'],
        ['Setting', '84 Bespoke Residences, Urban Coastal Ridge'],
        ['Live build', '6 pages with penthouse and yield guides']
      ],
      intro: 'Effortless lock up and go living with morning coffee, quiet remote work lounges, and rooftop sunsets steps away. Atelier 44 Residences is a live six page concept website covering Life in the Precinct, Residences, Penthouse Collection, Ownership Yield, and Resident Concierge.',
      before: 'Modern apartment precincts juggle three very different conversations: unit buyers, executive leasing prospects, and body corporate resident questions, often all landing on one stretched reception desk.',
      solved: 'Each visitor path feels tailored from the first click, showcasing daily urban ease, backup power and water resilience, and transparent ownership yield. Behind the site, enquiries sort cleanly between sales, executive leasing, and body corporate desks while answering short term letting and pet rules in plain English.',
      last: 'After a couple of weeks, sales, leasing, and resident conversations stay cleanly separated, first replies arrive in under two minutes, and each desk starts the morning focused on the right people.',
      liveUrl: 'https://andileduma.github.io/atelier-44-residences/'
    },
    'farm-walkthrough': {
      kind: 'walkthrough',
      badge: 'Walkthrough · Built from public information',
      title: 'Farm Estate Walkthrough',
      image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1000&q=80',
      facts: [
        ['Setting', '750 ha Working Agrihood, KZN Midlands'],
        ['What we made', 'Lifestyle homepage + 5 part enquiry desk'],
        ['Status', 'Prepared from public information only']
      ],
      intro: 'A ground up study prepared from public information for a 750 hectare working agrihood in the KwaZulu Natal Midlands. We reimagined how a relocating family discovers open pasture, school proximity, and estate rules, and how the office desk answers weekend enquiries in plain English without losing leads to a shared inbox.',
      before: 'Public estate pages often read like administrative notice boards, burying working farm life, trails, and school proximity beneath long specification lists while sending every enquiry to a single shared inbox.',
      solved: 'We structured the visit around daily rhythm: morning mist across open pasture, safe family cycling paths, farm gate produce, and calm security before inviting a private viewing. A family asking about small holding rules, pets, and weekend viewings receives a warm plain English reply within two minutes, sorted straight to Sales while HOA questions stay with Estate Management.',
      last: 'After a couple of weeks, first reply time is under two minutes, more enquiries reach the right desk on the first touch, and evening and weekend visitors are booking private viewings. We measure first reply speed, right desk sorting accuracy, and booked private viewings.'
    },
    'tideline': {
      kind: 'concept',
      badge: 'Ridgeline concept · In studio',
      title: 'Tideline Dune Sanctuary',
      image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1000&q=80',
      facts: [
        ['Estate archetype', 'Eco Coastal Forest and Beachfront Estate'],
        ['Audience', 'Coastal semigrants and holiday homeowners'],
        ['Status', 'In studio concept direction (Blueprint 03)']
      ],
      intro: 'Indigenous dune forest living with weekend and holiday enquiry cover so coastal buyers are greeted while visiting the shore.',
      before: 'Coastal estates see their heaviest browsing over weekends and school holidays when offices are closed, while conservation rules sit locked inside large downloadable files.',
      solved: 'Captures holiday and Sunday evening enquiries immediately, answers dune height and indigenous planting questions in clear English, and has Monday viewing briefs ready at 08:00. The lifestyle story opens with elevated milkwood boardwalks, barefoot beach club mornings, and low impact coastal architecture.',
      last: 'After a couple of weeks, holiday and Sunday enquiries are not lost, conservation rules are answered clearly, and Monday viewing briefs are ready.'
    },
    'veridian': {
      kind: 'concept',
      badge: 'Ridgeline concept · In studio',
      title: 'Veridian Ridge Precinct',
      image: 'https://images.unsplash.com/photo-1600607686527-6fb886090705?auto=format&fit=crop&w=1000&q=80',
      facts: [
        ['Estate archetype', 'Multi Phase Off Plan New Development'],
        ['Audience', 'First phase buyers and long term investors'],
        ['Status', 'In studio concept direction (Blueprint 05)']
      ],
      intro: 'Transparent off plan phasing separating completed, under construction, and future amenities with warm pre viewing buyer notes.',
      before: 'Off plan buyers hesitate when phases, transfer duty, and completion dates feel unclear or buried inside sales brochures.',
      solved: 'Separates what is completed today, under construction, and planned for future phases with calm architectural transparency and clear plot and plan options. Deposit structure, no transfer duty savings, and Phase 1 handover dates are explained in plain English, routing serious buyers straight to the developer sales director.',
      last: 'After a couple of weeks, phase questions are answered clearly, handover expectations are set, and serious buyers reach the developer sales director ready to view.'
    },
    'note-1': {
      badge: 'Journal · Estate Hospitality',
      title: 'What a prospective family feels in the first two minutes',
      facts: [
        ['Reading time', '2 minutes'],
        ['For', 'Estate Managers and Sales Directors'],
        ['Focus', 'First impressions']
      ],
      sections: [
        ['Emotion arrives before specifications', 'A family relocating to KZN or the Western Cape rarely falls in love with a table of stand sizes. They picture morning coffee on the veranda, safe afternoon cycling, and how calm the gatehouse feels.'],
        ['The two minute silence test', 'When a family finally writes in, waiting 36 hours for a reply cools the warmth they just felt. A composed personal estate branded reply within two minutes signals that the community is run with care.']
      ]
    },
    'note-2': {
      badge: 'Journal · HOA and Compliance',
      title: 'Why dumping a 60 MB rulebook cools down serious buyers',
      facts: [
        ['Reading time', '2 minutes'],
        ['For', 'HOA Boards and Estate Offices'],
        ['Focus', 'Clear answers']
      ],
      sections: [
        ['One simple question, forty pages of rules', 'Most buyers and architects only want a straight answer to one question: pets, roof pitch, or levy inclusions. Sending a massive downloadable archive feels bureaucratic and slows the decision.'],
        ['Plain English builds trust', 'When your enquiry desk is trained on your real conduct rules and guidelines, it replies with three clear sentences answering the exact question, while keeping your office team out of repetitive email chains.']
      ]
    },
    'note-3': {
      badge: 'Journal · Weekend Viewings',
      title: 'How Sunday evening browsing decides Monday morning viewings',
      facts: [
        ['Reading time', '2 minutes'],
        ['For', 'Developers and Sales Teams'],
        ['Focus', 'After hours cover']
      ],
      sections: [
        ['Families research together after hours', 'Couples compare estates after dinner and on Sunday afternoons, right when estate offices are closed. If they hear nothing until Tuesday, they have already booked viewings elsewhere.'],
        ['Starting Monday ahead', 'With calm after hours and weekend cover, every evening enquiry is acknowledged warmly, answered clearly, and placed on your sales team desk before Monday morning coffee.']
      ]
    },
    'privacy': {
      badge: 'POPIA and Privacy',
      title: 'Privacy Policy',
      facts: [
        ['Jurisdiction', 'South Africa (POPIA)'],
        ['Region', 'KwaZulu Natal and Western Cape'],
        ['Commitment', 'Zero third party sharing']
      ],
      sections: [
        ['How we handle your enquiry', 'Details shared through our conversation form are used solely to respond to your estate enquiry. We never sell, rent, or pass contact details to external brokers or mailing lists.'],
        ['Estate data care', 'When we set up an enquiry desk for a residential estate, all resident and buyer messages remain under the estate governance in line with the Protection of Personal Information Act (POPIA).']
      ]
    },
    'terms': {
      badge: 'Studio Standards',
      title: 'Terms of Engagement',
      facts: [
        ['Ownership', '100% Estate Owned'],
        ['Concepts', 'Clearly labelled walkthroughs'],
        ['Transparency', 'Written scope before work begins']
      ],
      sections: [
        ['Honest showcase labelling', 'Every project in our Work index is clearly marked as a walkthrough built from public information or a Ridgeline Studio concept. We never present concept work as a past client contract.'],
        ['Full client ownership', 'Commissioned estate websites, domains, photography, and written copy belong entirely to the estate or developer upon handover.']
      ]
    }
  };

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function openModal(id) {
    const entry = modalEntries[id];
    if (!entry || !modal || !modalBody) return;

    const factsHtml = (entry.facts || [])
      .map(([k, v]) => `<div><span>${escapeHtml(k)}</span><strong>${escapeHtml(v)}</strong></div>`)
      .join('');

    let bodyHtml;

    if (entry.kind === 'concept' || entry.kind === 'walkthrough') {
      const title = escapeHtml(entry.title);
      const image = escapeHtml(entry.image || '');
      const secondaryImage = escapeHtml(entry.secondaryImage || '');
      const intro = escapeHtml(entry.intro || '');
      const before = escapeHtml(entry.before || '');
      const solved = escapeHtml(entry.solved || '');
      const last = escapeHtml(entry.last || '');

      bodyHtml = `
        <div class="modal-preview-scroll" tabindex="0" role="region" aria-label="Scrollable website preview">
          <p class="eyebrow modal-badge">${escapeHtml(entry.badge || '')}</p>
          <p class="eyebrow">Scrollable website preview</p>
          <h3>${title}</h3>
          ${image ? `<img class="modal-preview-image" src="${image}" alt="${title} hero view">` : ''}
          <div class="modal-preview-section">
            <strong>Concept preview</strong>
            <p>${intro}</p>
          </div>
          ${secondaryImage ? `<img class="modal-preview-image" src="${secondaryImage}" alt="${title} residence view">` : ''}
          <div class="modal-preview-section">
            <strong>Estate overview</strong>
            <p>${(entry.facts || []).map(([k, v]) => `${escapeHtml(k)}: ${escapeHtml(v)}`).join('. ')}</p>
          </div>
          <div class="modal-preview-section">
            <strong>Lifestyle note</strong>
            <p>${solved}</p>
          </div>
          <div class="modal-preview-section">
            <strong>Enquiry note</strong>
            <p>${last}</p>
          </div>
        </div>

        <section class="modal-intro">
          <p class="eyebrow">Introduce the estate</p>
          <h4>Introduce the estate</h4>
          <p>${intro}</p>
          <div class="modal-facts">${factsHtml}</div>
        </section>

        <section class="modal-problems">
          <p class="eyebrow">Problems before and how we solved them</p>
          <h4>Problems before and how we solved them</h4>
          <div class="modal-reply-box">
            <strong>What usually happens</strong>
            <p>${before}</p>
          </div>
          <div class="modal-reply-box">
            <strong>What we put in place</strong>
            <p>${solved}</p>
          </div>
        </section>

        <section class="modal-last-chapter">
          <p class="eyebrow">Last chapter</p>
          <h4>Last chapter: how it worked after a couple of weeks</h4>
          <p>${last}</p>
        </section>
      `;
    } else {
      const sectionsHtml = (entry.sections || [])
        .map(([h, p]) => `<div class="modal-reply-box"><strong>${escapeHtml(h)}</strong><p>${escapeHtml(p)}</p></div>`)
        .join('');

      bodyHtml = `
        <p class="eyebrow">${escapeHtml(entry.badge || '')}</p>
        <h3>${escapeHtml(entry.title || '')}</h3>
        <div class="modal-facts">${factsHtml}</div>
        ${sectionsHtml}
      `;
    }

    modalBody.innerHTML = `
      ${bodyHtml}
      <div class="modal-cta-row">
        ${entry.liveUrl ? `<a href="${escapeHtml(entry.liveUrl)}" class="btn-pill btn-dark" target="_blank" rel="noopener noreferrer">Visit live concept site <span class="arrow-circle">→</span></a>` : ''}
        <a href="index.html#conversation" class="btn-pill ${entry.liveUrl ? 'btn-ghost-light' : 'btn-dark'}" id="modal-cta-link">Start a conversation <span class="arrow-circle">→</span></a>
      </div>
    `;

    modal.classList.add('open');
    document.body.style.overflow = 'hidden';

    const cta = document.getElementById('modal-cta-link');
    if (cta) cta.addEventListener('click', () => closeModal());
  }

  function closeModal() {
    if (!modal) return;
    modal.classList.remove('open');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('[data-modal]').forEach((trigger) => {
    trigger.addEventListener('click', () => openModal(trigger.dataset.modal));
  });

  if (modalClose) modalClose.addEventListener('click', closeModal);
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
  }
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeModal();
      setDrawer(false);
    }
  });

  // One question at a time conversation form
  const convForm = document.getElementById('conversation-form');
  const convSuccess = document.getElementById('conversation-success');
  const convReset = document.getElementById('conversation-reset');
  const wizardSteps = convForm ? Array.from(convForm.querySelectorAll('.wizard-step')) : [];
  const wizardBack = document.getElementById('wizard-back');
  const wizardNext = document.getElementById('wizard-next');
  const wizardSubmit = document.getElementById('wizard-submit');
  const wizardStepLabel = document.getElementById('wizard-step-label');
  const wizardStepName = document.getElementById('wizard-step-name');
  let currentStep = 0;

  const stepNames = [
    'What would you like to improve?',
    'What is your name?',
    'What is your estate or organisation?',
    'What email or phone should we reply to?'
  ];

  function renderWizard() {
    if (!convForm) return;
    wizardSteps.forEach((step, index) => {
      const active = index === currentStep;
      step.classList.toggle('active', active);
      step.hidden = !active;
      const input = step.querySelector('input, textarea, select');
      if (input) input.required = active;
    });

    if (wizardStepLabel) wizardStepLabel.textContent = `Step ${currentStep + 1} of ${wizardSteps.length}`;
    if (wizardStepName) wizardStepName.textContent = stepNames[currentStep] || '';
    if (wizardBack) wizardBack.disabled = currentStep === 0;
    if (wizardNext) wizardNext.hidden = currentStep === wizardSteps.length - 1;
    if (wizardSubmit) wizardSubmit.hidden = currentStep !== wizardSteps.length - 1;
  }

  function currentInput() {
    const step = wizardSteps[currentStep];
    return step ? step.querySelector('input, textarea, select') : null;
  }

  function validateCurrent() {
    const input = currentInput();
    if (!input) return true;
    if (!input.value.trim()) {
      input.reportValidity ? input.reportValidity() : input.focus();
      input.focus();
      return false;
    }
    return true;
  }

  if (wizardBack) {
    wizardBack.addEventListener('click', () => {
      if (currentStep > 0) currentStep -= 1;
      renderWizard();
      const input = currentInput();
      if (input) input.focus();
    });
  }

  if (wizardNext) {
    wizardNext.addEventListener('click', () => {
      if (!validateCurrent()) return;
      if (currentStep < wizardSteps.length - 1) currentStep += 1;
      renderWizard();
      const input = currentInput();
      if (input) input.focus();
    });
  }

  if (convForm && convSuccess) {
    renderWizard();

    convForm.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && currentStep < wizardSteps.length - 1) {
        e.preventDefault();
        if (!validateCurrent()) return;
        currentStep += 1;
        renderWizard();
        const input = currentInput();
        if (input) input.focus();
      }
    });

    convForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!validateCurrent()) return;

      const name = (document.getElementById('conv-name')?.value || '').trim();
      const estate = (document.getElementById('conv-estate')?.value || '').trim();
      const contact = (document.getElementById('conv-contact')?.value || '').trim();

      const summary = document.getElementById('conv-summary');
      if (summary) {
        summary.textContent = `Thank you, ${name}. We have noted your message for ${estate} and will reply to ${contact} in plain English.`;
      }
      convForm.style.display = 'none';
      convSuccess.classList.add('visible');
    });
  }

  if (convReset && convForm && convSuccess) {
    convReset.addEventListener('click', () => {
      convForm.reset();
      convForm.style.display = '';
      convSuccess.classList.remove('visible');
      currentStep = 0;
      renderWizard();
    });
  }

  // Book a call calendar and time picker
  const bookingForm = document.getElementById('booking-form');
  const bookingSuccess = document.getElementById('booking-success');
  const bookingSummary = document.getElementById('booking-summary');

  if (bookingForm && bookingSuccess) {
    bookingForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const date = document.getElementById('booking-date')?.value || '';
      const time = document.getElementById('booking-time')?.value || '';
      if (!date || !time) return;

      if (bookingSummary) bookingSummary.textContent = `Requested time: ${date} at ${time}. We will confirm.`;
      bookingForm.style.display = 'none';
      bookingSuccess.classList.add('visible');
    });
  }

  // Floating live demo button
  const floatingDemo = document.getElementById('floating-demo');
  if (floatingDemo) {
    floatingDemo.addEventListener('click', (e) => {
      const target = document.getElementById('live-demo');
      if (target) {
        e.preventDefault();
        renderScenario('family');
        target.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    });
  }
})();