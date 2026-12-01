/* How It Works interactive stepped visual stage */
(function () {
  const hiwSteps = Array.from(document.querySelectorAll('.hiw-step'));
  const hiwImage = document.getElementById('hiw-stage-image');
  const hiwKicker = document.getElementById('hiw-stage-kicker');
  const hiwLabel = document.getElementById('hiw-stage-label');
  const hiwPrev = document.getElementById('hiw-prev');
  const hiwNext = document.getElementById('hiw-next');

  if (!hiwSteps.length || !hiwImage) return;

  const hiwData = [
    {
      kicker: 'Step 01 · Week 1',
      label: 'Walk the estate and map every buyer question',
      image: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80',
      alt: 'Sunlit residential estate architecture and landscaped grounds'
    },
    {
      kicker: 'Step 02 · Weeks 2 to 3',
      label: 'Shape the lifestyle story and daily rhythm pages',
      image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80',
      alt: 'Warm architectural interior opening onto an estate terrace'
    },
    {
      kicker: 'Step 03 · Week 3 to 4',
      label: 'Connect Sales, Letting, and HOA reply desks',
      image: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=80',
      alt: 'Quiet modern architectural courtyard and estate reception space'
    },
    {
      kicker: 'Step 04 · Launch and ongoing',
      label: 'Go live cleanly while sales wakes up to briefed viewings',
      image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
      alt: 'Sunlit estate residence ready for private family viewings'
    }
  ];

  let hiwIndex = 0;

  function setHiwStep(nextIndex) {
    hiwIndex = (nextIndex + hiwData.length) % hiwData.length;
    const item = hiwData[hiwIndex];

    hiwSteps.forEach((btn, idx) => {
      const isActive = idx === hiwIndex;
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-selected', String(isActive));
    });

    if (hiwKicker) hiwKicker.textContent = item.kicker;
    if (hiwLabel) hiwLabel.textContent = item.label;

    hiwImage.classList.add('is-swapping');
    window.setTimeout(() => {
      hiwImage.src = item.image;
      hiwImage.alt = item.alt;
      hiwImage.classList.remove('is-swapping');
    }, 140);
  }

  hiwSteps.forEach((btn, idx) => {
    btn.addEventListener('click', () => setHiwStep(idx));
  });

  if (hiwPrev) hiwPrev.addEventListener('click', () => setHiwStep(hiwIndex - 1));
  if (hiwNext) hiwNext.addEventListener('click', () => setHiwStep(hiwIndex + 1));
})();
