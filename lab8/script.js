const form = document.getElementById('contact-form');
const formStatus = document.getElementById('form-status');

const rules = {
  name: /^[A-Za-zА-Яа-яІіЇїЄєҐґ' -]{2,}$/,
  phone: /^\+?[\d\s()-]{10,}$/,
  email: /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/,
  message: /\S{2,}/
};

form.addEventListener('submit', function (event) {
  event.preventDefault();

  let hasError = false;

  Object.keys(rules).forEach(function (name) {
    const field = form.elements[name];
    const isValid = rules[name].test(field.value.trim());
    field.classList.toggle('error', !isValid);
    if (!isValid) {
      hasError = true;
    }
  });

  if (hasError) {
    formStatus.textContent = 'Please fill in the highlighted fields correctly.';
    formStatus.className = 'discount__status is-error';
  } else {
    formStatus.textContent = 'Thank you! We will contact you soon.';
    formStatus.className = 'discount__status';
    form.reset();
  }
});

form.addEventListener('input', function (event) {
  const field = event.target;
  if (field.classList.contains('error') && rules[field.name].test(field.value.trim())) {
    field.classList.remove('error');
  }
});

const slider = document.getElementById('slider');
const dotsBlock = document.getElementById('dots');
const cards = slider.querySelectorAll('.review');

function getVisibleCount() {
  const cardWidth = cards[0].getBoundingClientRect().width;
  return Math.max(1, Math.round(slider.clientWidth / cardWidth));
}

function getStep() {
  return cards[1].offsetLeft - cards[0].offsetLeft;
}

function buildDots() {
  const pages = cards.length - getVisibleCount() + 1;
  dotsBlock.innerHTML = '';
  for (let i = 0; i < pages; i++) {
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.setAttribute('aria-label', 'Review ' + (i + 1));
    dot.addEventListener('click', function () {
      slider.scrollTo({ left: i * getStep() });
    });
    dotsBlock.appendChild(dot);
  }
  updateDots();
}

function updateDots() {
  const index = Math.round(slider.scrollLeft / getStep());
  dotsBlock.querySelectorAll('button').forEach(function (dot, i) {
    dot.classList.toggle('active', i === index);
  });
}

slider.addEventListener('scroll', updateDots);
window.addEventListener('resize', buildDots);
buildDots();
