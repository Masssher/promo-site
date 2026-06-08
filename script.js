const cursorGlow = document.getElementById('cursorGlow');
const page = document.body.dataset.page;

// Общая JS-анимация по событию мыши: неоновое свечение следует за курсором.
document.addEventListener('mousemove', (event) => {
  cursorGlow.style.left = `${event.clientX}px`;
  cursorGlow.style.top = `${event.clientY}px`;
});

// Плавное появление блоков при загрузке.
const revealItems = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) entry.target.classList.add('visible');
  });
}, { threshold: 0.2 });
revealItems.forEach((item) => revealObserver.observe(item));

if (page === 'home') {
  const orb = document.getElementById('heroOrb');
  let hue = 0;

  document.addEventListener('mousemove', (event) => {
    const x = (event.clientX / window.innerWidth - 0.5) * 30;
    const y = (event.clientY / window.innerHeight - 0.5) * 30;
    orb.style.transform = `rotateX(${-y}deg) rotateY(${x}deg) scale(1.03)`;
  });

  document.addEventListener('keydown', (event) => {
    if (event.code === 'Space') {
      hue += 60;
      orb.style.filter = `hue-rotate(${hue}deg) drop-shadow(0 0 55px rgba(255,59,212,0.55))`;
      event.preventDefault();
    }
  });
}

if (page === 'lineup') {
  const buttons = document.querySelectorAll('.stage-btn');
  const cards = document.querySelectorAll('.artist-card');

  function filterStage(stage) {
    buttons.forEach((btn) => btn.classList.toggle('active', btn.dataset.stage === stage));
    cards.forEach((card) => {
      const shouldShow = stage === 'all' || card.dataset.stage === stage;
      card.classList.toggle('dimmed', !shouldShow);
    });
  }

  buttons.forEach((button) => {
    button.addEventListener('click', () => filterStage(button.dataset.stage));
  });

  cards.forEach((card) => {
    card.addEventListener('mouseenter', () => card.style.boxShadow = '0 0 38px rgba(52,245,255,0.28)');
    card.addEventListener('mouseleave', () => card.style.boxShadow = 'none');
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === '1') filterStage('main');
    if (event.key === '2') filterStage('deep');
    if (event.key === '3') filterStage('art');
    if (event.key.toLowerCase() === 'r') filterStage('all');
  });
}

if (page === 'tickets') {
  const tickets = Array.from(document.querySelectorAll('.ticket-card'));
  const chosenTicket = document.getElementById('chosenTicket');
  const orderMessage = document.getElementById('orderMessage');
  const buyButton = document.getElementById('buyButton');
  let currentIndex = 0;

  function selectTicket(index) {
    currentIndex = (index + tickets.length) % tickets.length;
    tickets.forEach((ticket, i) => ticket.classList.toggle('selected', i === currentIndex));
    const name = tickets[currentIndex].querySelector('h2').textContent;
    chosenTicket.textContent = `Выбран билет: ${name}`;
  }

  tickets.forEach((ticket, index) => {
    ticket.addEventListener('click', () => selectTicket(index));
    ticket.addEventListener('mouseenter', () => ticket.style.boxShadow = '0 0 34px rgba(52,245,255,0.25)');
    ticket.addEventListener('mouseleave', () => ticket.style.boxShadow = '');
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowRight') selectTicket(currentIndex + 1);
    if (event.key === 'ArrowLeft') selectTicket(currentIndex - 1);
    if (event.key === 'Enter') {
      const name = tickets[currentIndex].querySelector('h2').textContent;
      orderMessage.textContent = `Заявка на ${name} оформлена в демо-режиме!`;
      buyButton.classList.add('pulse');
    }
  });

  buyButton.addEventListener('click', () => {
    const name = tickets[currentIndex].querySelector('h2').textContent;
    orderMessage.textContent = `Заявка на ${name} оформлена в демо-режиме!`;
  });
}
