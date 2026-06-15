const destinationRadios = document.querySelectorAll('input[name="destination"]');
const visitorCountInput = document.getElementById('visitor-count');
const decreaseButton = document.getElementById('decrease');
const increaseButton = document.getElementById('increase');
const continueButton = document.getElementById('continue-button');
const bookingMessage = document.getElementById('booking-message');
const paymentSection = document.getElementById('payment-section');
const backButton = document.getElementById('back-button');
const payButton = document.getElementById('pay-button');
const cancelButton = document.getElementById('cancel-button');
const paymentMessage = document.getElementById('payment-message');

const orderStatusLabel = document.getElementById('order-status');
const ticketSection = document.getElementById('ticket-section');
const ticketIdLabel = document.getElementById('ticket-id');
const ticketCanvas = document.getElementById('ticket-qr');
const downloadTicketButton = document.getElementById('download-ticket-button');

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

const orderState = {
  status: 'belum_bayar',
  ticketId: null,
  ticketUsed: false,
};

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

function setOrderStatus(status) {
  orderState.status = status;
  const labels = {
    belum_bayar: 'Belum Bayar',
    lunas: 'Lunas',
    dibatalkan: 'Dibatalkan',
  };
  orderStatusLabel.textContent = labels[status] || 'Tidak Diketahui';
}

function generateTicketId() {
  return 'PMB-' + Date.now().toString(36).toUpperCase() + '-' + Math.random().toString(36).slice(2, 10).toUpperCase();
}

function createTicketQr(text) {
  return new Promise((resolve, reject) => {
    if (!window.QRCode || !ticketCanvas) {
      return reject(new Error('QR code library tidak tersedia'));
    }

    QRCode.toCanvas(ticketCanvas, text, { errorCorrectionLevel: 'H', width: 240 }, (error) => {
      if (error) {
        reject(error);
      } else {
        resolve();
      }
    });
  });
}

function downloadTicket() {
  if (!orderState.ticketId || orderState.ticketUsed) {
    window.alert('Tiket sudah digunakan atau tidak tersedia lagi.');
    return;
  }

  const link = document.createElement('a');
  link.href = ticketCanvas.toDataURL('image/png');
  link.download = `Tiket-PMB-${orderState.ticketId}.png`;
  link.click();
}

function validateBookingForm() {
  if (!fullNameInput.value.trim() || !emailInput.value.trim() || !phoneInput.value.trim()) {
    bookingMessage.textContent = 'Mohon lengkapi semua informasi pemesanan.';
    return false;
  }
  bookingMessage.textContent = '';
  return true;
}

function showPaymentSection() {
  updateSummary();
  paymentName.textContent = fullNameInput.value.trim();
  paymentEmail.textContent = emailInput.value.trim();
  paymentDestination.textContent = currentName();
  paymentCount.textContent = visitorCountInput.value;
  paymentTotal.textContent = summaryTotal.textContent;

  setOrderStatus('belum_bayar');
  paymentMessage.textContent = '';
  paymentSection.classList.remove('hidden');
  cancelButton.classList.remove('hidden');
  ticketSection.classList.add('hidden');
  orderState.ticketUsed = false;
  window.scrollTo({ top: paymentSection.offsetTop - 24, behavior: 'smooth' });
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

continueButton.addEventListener('click', () => {
  if (!validateBookingForm()) {
    return;
  }
  showPaymentSection();
});

backButton.addEventListener('click', () => {
  paymentSection.classList.add('hidden');
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

cancelButton.addEventListener('click', () => {
  setOrderStatus('dibatalkan');
  paymentSection.classList.add('hidden');
  ticketSection.classList.add('hidden');
  cancelButton.classList.add('hidden');
  paymentMessage.textContent = 'Pembayaran telah dibatalkan.';
});

payButton.addEventListener('click', async () => {
  const details = paymentDetailsInput.value.trim();
  if (!details) {
    paymentMessage.textContent = 'Masukkan detail pembayaran terlebih dahulu.';
    return;
  }

  paymentMessage.textContent = '';

  setOrderStatus('lunas');
  cancelButton.classList.add('hidden');
  orderState.ticketId = orderState.ticketId || generateTicketId();
  ticketIdLabel.textContent = orderState.ticketId;
  ticketSection.classList.remove('hidden');

  try {
    await createTicketQr(`PMB-TICKET:${orderState.ticketId}`);
  } catch (error) {
    paymentMessage.textContent = 'Gagal membuat QR code tiket. Refresh halaman dan coba lagi.';
    console.error(error);
    return;
  }

  downloadTicketButton.disabled = false;
  downloadTicketButton.classList.remove('disabled');
  window.scrollTo({ top: ticketSection.offsetTop - 16, behavior: 'smooth' });
  window.alert(`Pembayaran berhasil!\nNama: ${fullNameInput.value.trim()}\nTotal: ${summaryTotal.textContent}`);
});

downloadTicketButton.addEventListener('click', () => {
  if (orderState.status !== 'lunas') {
    paymentMessage.textContent = 'Tiket hanya dapat diunduh setelah pembayaran lunas.';
    return;
  }

  downloadTicket();
});

function initialize() {
  setOrderStatus('belum_bayar');
  ticketSection.classList.add('hidden');
  cancelButton.classList.add('hidden');
  updateSummary();
}

initialize();
