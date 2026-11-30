const API_URL = 'https://randomuser.me/api/?results=5';

const button = document.getElementById('download');
const statusText = document.getElementById('status');
const usersBlock = document.getElementById('users');

function addLine(card, label, value) {
  const p = document.createElement('p');
  p.textContent = label + ': ' + value;
  card.appendChild(p);
}

function createCard(user) {
  const card = document.createElement('article');
  card.className = 'card';

  const img = document.createElement('img');
  img.src = user.picture.large;
  img.alt = user.name.first + ' ' + user.name.last;
  card.appendChild(img);

  addLine(card, 'City', user.location.city);
  addLine(card, 'Country', user.location.country);
  addLine(card, 'Name', user.name.first + ' ' + user.name.last);
  addLine(card, 'Postcode', user.location.postcode);

  return card;
}

button.addEventListener('click', function () {
  button.disabled = true;
  statusText.textContent = 'Завантаження...';

  fetch(API_URL)
    .then(function (response) {
      if (!response.ok) {
        throw new Error('HTTP ' + response.status);
      }
      return response.json();
    })
    .then(function (data) {
      usersBlock.innerHTML = '';
      data.results.forEach(function (user) {
        usersBlock.appendChild(createCard(user));
      });
      statusText.textContent = 'Успішно!';
    })
    .catch(function (error) {
      statusText.textContent = 'Помилка завантаження: ' + error.message;
    })
    .finally(function () {
      button.disabled = false;
    });
});
