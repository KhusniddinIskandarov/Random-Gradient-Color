const body = document.body;
const generateBtn = document.getElementById('generateBtn');
const copyBtn = document.getElementById('copyBtn');
const colorText = document.querySelector('.color-text');
const swatch1 = document.getElementById('swatch1');
const swatch2 = document.getElementById('swatch2');
const hex1 = document.getElementById('hex1');
const hex2 = document.getElementById('hex2');

const hexChars = '0123456789abcdef';
let currentGradient = '';

const randomHex = () => {
  let color = '#';
  for (let i = 0; i < 6; i++) {
    color += hexChars[Math.floor(Math.random() * hexChars.length)];
  }
  return color;
};

const setGradient = () => {
  const color1 = randomHex();
  const color2 = randomHex();
  const deg = Math.floor(Math.random() * 360);
  currentGradient = `linear-gradient(${deg}deg, ${color1}, ${color2})`;

  body.style.background = currentGradient;
  colorText.textContent = currentGradient;
  swatch1.style.background = color1;
  swatch2.style.background = color2;
  hex1.textContent = color1;
  hex2.textContent = color2;
};

copyBtn.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(`background: ${currentGradient};`);
    copyBtn.textContent = 'Copied!';
    setTimeout(() => (copyBtn.textContent = 'Copy CSS'), 1400);
  } catch {
    copyBtn.textContent = 'Copy failed';
    setTimeout(() => (copyBtn.textContent = 'Copy CSS'), 1400);
  }
});

generateBtn.addEventListener('click', setGradient);
window.addEventListener('keydown', (e) => {
  if (e.code === 'Space' && e.target === document.body) {
    e.preventDefault();
    setGradient();
  }
});

setGradient();
