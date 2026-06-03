/* ============================
   Thai Chai Thai Plus — JS
   ============================ */

const GOVT_RATE = 0.6;
const USER_RATE = 0.4;

const priceInput = document.getElementById('price');
const emptyEl    = document.getElementById('empty');
const resultEl   = document.getElementById('result-content');
const govtAmountEl  = document.getElementById('govt-amount');
const userAmountEl  = document.getElementById('user-amount');
const totalAmountEl = document.getElementById('total-amount');
const savingsAmountEl = document.getElementById('savings-amount');

function fmt(n) {
  return n.toLocaleString('th-TH', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

function calculate() {
  const raw   = parseFloat(priceInput.value);
  const price = isNaN(raw) || raw <= 0 ? 0 : raw;

  if (price === 0) {
    emptyEl.removeAttribute('hidden');
    resultEl.setAttribute('hidden', '');
    return;
  }

  const govt = price * GOVT_RATE;
  const user = price * USER_RATE;

  govtAmountEl.textContent  = fmt(govt) + ' บาท';
  userAmountEl.textContent  = fmt(user) + ' บาท';
  totalAmountEl.textContent = fmt(price) + ' บาท';
  savingsAmountEl.textContent = fmt(govt);

  emptyEl.setAttribute('hidden', '');
  resultEl.removeAttribute('hidden');

  resultEl.classList.remove('pop');
  void resultEl.offsetWidth;
  resultEl.classList.add('pop');
}

priceInput.addEventListener('input', calculate);
priceInput.addEventListener('paste', () => setTimeout(calculate, 0));

priceInput.focus();