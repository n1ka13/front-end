const birth = document.getElementById('birth');
const education = document.querySelector('.education');

const birthColors = [
  { background: '#118f8f', text: '#000000' },
  { background: '#f5f511', text: '#1111f5' }
];

const educationColors = [
  { background: '#1111f5', text: '#f5f511' },
  { background: '#000000', text: '#118f8f' }
];

function addColorChange(element, colors) {
  let clicks = 0;
  element.addEventListener('click', function () {
    const current = colors[clicks % colors.length];
    element.style.backgroundColor = current.background;
    element.style.color = current.text;
    clicks++;
  });
}

addColorChange(birth, birthColors);
addColorChange(education, educationColors);

const gallery = document.getElementById('gallery');
const step = 50;
const minWidth = 100;
let imageWidth = 399;

function createImage() {
  const link = document.createElement('a');
  link.href = 'https://www.comune.bogliasco.ge.it/';
  link.target = '_blank';
  link.rel = 'noopener';

  const image = document.createElement('img');
  image.src = 'bogliasco.jpg';
  image.alt = 'Вид на Больяско, Італія';
  image.width = imageWidth;

  link.appendChild(image);
  return link;
}

function resizeImages() {
  gallery.querySelectorAll('img').forEach(function (image) {
    image.width = imageWidth;
  });
}

document.getElementById('add').addEventListener('click', function () {
  gallery.appendChild(createImage());
});

document.getElementById('zoom-in').addEventListener('click', function () {
  imageWidth += step;
  resizeImages();
});

document.getElementById('zoom-out').addEventListener('click', function () {
  imageWidth = Math.max(imageWidth - step, minWidth);
  resizeImages();
});

document.getElementById('remove').addEventListener('click', function () {
  const lastLink = gallery.lastElementChild;
  if (lastLink) {
    lastLink.remove();
  }
});
