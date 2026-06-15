const destinationRadios = document.querySelectorAll('input[name="destination"]');
const visitorCountInput = document.getElementById('visitor-count');
const decreaseButton = document.getElementById('decrease');
const increaseButton = document.getElementById('increase');
const continueButton = document.getElementById('continue-button');
const bookingMessage = document.getElementById('booking-message');
const paymentSection = document.getElementById('payment-section');
const backButton = document.getElementById('back-button');
const payButton = document.getElementById('pay-button');
const paymentMessage = document.getElementById('payment-message');

const summaryDestination = document.getElementById('summary-destination');
const summaryPrice = document.getElementById('summary-price');
const summaryCount = document.getElementById('summary-count');
const summaryTotal = document.getElementById('summary-total');

const paymentName = document.getElementById('payment-name');
const paymentEmail = document.getElementById('payment-email');
const paymentDestination = document.getElementById('payment-destination');
const paymentCount = document.getElementById('payment-count');
const paymentTotal = document.getElementById('payment-total');

const fullNameInput = document.getElementById('full-name');
const emailInput = document.getElementById('email');
const phoneInput = document.getElementById('phone');
const paymentDetailsInput = document.getElementById('payment-details');
const paymentMethodInput = document.getElementById('payment-method');

function formatRupiah(value) {
  return 'Rp ' + Number(value).toLocaleString('id-ID') + ',00';
}

function selectedDestination() {
  return Array.from(destinationRadios).find((radio) => radio.checked);
}

function currentPrice() {
  return Number(selectedDestination().value);
}

function currentName() {
  return selectedDestination().parentElement.querySelector('strong').textContent;
}

function updateSummary() {
  const price = currentPrice();
  const count = Number(visitorCountInput.value) || 1;
  const total = price * count;

  summaryDestination.textContent = currentName();
  summaryPrice.textContent = formatRupiah(price);
  summaryCount.textContent = count;
  summaryTotal.textContent = formatRupiah(total);
}

function clampVisitorCount() {
  let count = Number(visitorCountInput.value);
  if (!Number.isFinite(count) || count < 1) {
    count = 1;
  }
  if (count > 10) {
    count = 10;
  }
  visitorCountInput.value = count;
}

visitorCountInput.addEventListener('change', () => {
  clampVisitorCount();
  updateSummary();
});

decreaseButton.addEventListener('click', () => {
  const count = Math.max(1, Number(visitorCountInput.value) - 1);
  visitorCountInput.value = count;
  updateSummary();
});

increaseButton.addEventListener('click', () => {
  const count = Math.min(10, Number(visitorCountInput.value) + 1);
  visitorCountInput.value = count;
  updateSummary();
});

destinationRadios.forEach((radio) => {
  radio.addEventListener('change', updateSummary);
});

function validateBookingForm() {
  if (!fullNameInput.value.trim() || !emailInput.value.trim() || !phoneInput.value.trim()) {
    bookingMessage.textContent = 'Mohon lengkapi semua informasi pemesanan.';
    return false;
  }
  bookingMessage.textContent = '';
  return true;
}

continueButton.addEventListener('click', () => {
  if (!validateBookingForm()) {
    return;
  }

  updateSummary();
  paymentName.textContent = fullNameInput.value.trim();
  paymentEmail.textContent = emailInput.value.trim();
  paymentDestination.textContent = currentName();
  paymentCount.textContent = visitorCountInput.value;
  paymentTotal.textContent = summaryTotal.textContent;

  paymentMessage.textContent = '';
  paymentSection.classList.remove('hidden');
  window.scrollTo({ top: paymentSection.offsetTop - 24, behavior: 'smooth' });
});

backButton.addEventListener('click', () => {
  paymentSection.classList.add('hidden');
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

payButton.addEventListener('click', () => {
  const details = paymentDetailsInput.value.trim();
  if (!details) {
    paymentMessage.textContent = 'Masukkan detail pembayaran terlebih dahulu.';
    return;
  }

  paymentMessage.textContent = '';
  alert(`Pembayaran berhasil!\nNama: ${fullNameInput.value.trim()}\nTotal: ${summaryTotal.textContent}`);
});

updateSummary();
