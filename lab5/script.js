const rules = {
  name: /^[А-ЯІЇЄҐ][а-яіїєґ'’-]+ [А-ЯІЇЄҐ]\.[А-ЯІЇЄҐ]\.$/,
  phone: /^\(\d{3}\)-\d{3}-\d{2}-\d{2}$/,
  faculty: /^[А-ЯІЇЄҐ]{2,5}$/,
  birthday: /^(0[1-9]|[12]\d|3[01])\.(0[1-9]|1[0-2])\.(19|20)\d{2}$/,
  address: /^м\. [А-ЯІЇЄҐ][а-яіїєґ'’]+([ -][А-ЯІЇЄҐа-яіїєґ][а-яіїєґ'’]+)*$/
};

const form = document.getElementById('form');
const result = document.getElementById('result');

form.addEventListener('submit', function (event) {
  event.preventDefault();

  let allValid = true;

  Object.keys(rules).forEach(function (id) {
    const input = document.getElementById(id);
    const field = input.parentElement;
    const value = input.value.trim();
    const isValid = rules[id].test(value);

    field.classList.toggle('valid', isValid);
    field.classList.toggle('invalid', !isValid);

    if (!isValid) {
      allValid = false;
    }
  });

  if (allValid) {
    Object.keys(rules).forEach(function (id) {
      document.getElementById('out-' + id).textContent = document.getElementById(id).value.trim();
    });
    result.hidden = false;
  } else {
    result.hidden = true;
  }
});

const variant = 11;
const size = 6;
const grid = document.getElementById('grid');
const palette = document.getElementById('palette');

for (let row = 0; row < size; row++) {
  const tr = document.createElement('tr');
  for (let col = 0; col < size; col++) {
    const td = document.createElement('td');
    td.textContent = row * size + col + 1;
    tr.appendChild(td);
  }
  grid.appendChild(tr);
}

function randomColor() {
  return '#' + Math.floor(Math.random() * 0x1000000).toString(16).padStart(6, '0');
}

const target = grid.querySelectorAll('td')[variant - 1];
target.classList.add('target');

target.addEventListener('mouseover', function () {
  target.style.backgroundColor = randomColor();
});

target.addEventListener('click', function () {
  target.style.backgroundColor = palette.value;
});

target.addEventListener('dblclick', function () {
  const cells = target.parentElement.children;
  for (let i = 0; i < cells.length; i++) {
    cells[i].style.backgroundColor = palette.value;
  }
});
