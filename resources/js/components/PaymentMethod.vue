<script setup>
import { ref } from 'vue';

const paymentMethod = ref('credit_card');
const cardNumber = ref('');
const cardName = ref('');
const cardExpiry = ref('');
const cardCVV = ref('');
const isDebit = ref(false);
const selectedBank = ref('');
const selectedEWallet = ref('');

const banks = ['BCA', 'BRI', 'Mandiri', 'BSI', 'Danamon', 'Bank Syariah Indonesia', 'CIMB Niaga', 'OJK'];
const eWallets = ['DANA', 'GOPAY', 'OVO', 'LinkAja', 'ShopeePay', 'Grab Pay'];

const customerInfo = ref({
  names: '',
  email: '',
  phone: '',
  destination: '',
  totalVisitor: 0,
  totalPrice: 0,
});

function goBack() {
  window.history.back();
}

function processPayment() {
  if (!validatePaymentForm()) {
    alert('Mohon lengkapi semua field pembayaran');
    return;
  }
  
  alert(`Pembayaran berhasil diproses!\nMetode: ${getPaymentMethodLabel()}`);
  // Di sini bisa ditambahkan API call untuk process payment
}

function validatePaymentForm() {
  if (paymentMethod.value === 'credit_card' || paymentMethod.value === 'debit_card') {
    return cardNumber.value.length >= 13 && cardName.value.trim() !== '' && cardExpiry.value && cardCVV.value;
  }
  if (paymentMethod.value === 'mobile_banking') {
    return selectedBank.value !== '';
  }
  if (paymentMethod.value === 'ewallet') {
    return selectedEWallet.value !== '';
  }
  return false;
}

function getPaymentMethodLabel() {
  const labels = {
    credit_card: 'Kartu Kredit',
    debit_card: 'Kartu Debit',
    mobile_banking: `Mobile Banking - ${selectedBank.value}`,
    ewallet: `E-Wallet - ${selectedEWallet.value}`,
  };
  return labels[paymentMethod.value] || 'Tidak diketahui';
}

function formatCardNumber(e) {
  let value = e.target.value.replace(/\D/g, '');
  let formatted = '';
  for (let i = 0; i < value.length; i++) {
    if (i > 0 && i % 4 === 0) formatted += ' ';
    formatted += value[i];
  }
  cardNumber.value = formatted.substring(0, 19);
}

function formatExpiry(e) {
  let value = e.target.value.replace(/\D/g, '');
  if (value.length >= 2) {
    value = value.substring(0, 2) + '/' + value.substring(2, 4);
  }
  cardExpiry.value = value.substring(0, 5);
}

function formatCVV(e) {
  cardCVV.value = e.target.value.replace(/\D/g, '').substring(0, 4);
}
</script>

<template>
  <main class="min-h-screen bg-gray-900 px-4 py-6 sm:px-6 lg:px-8 text-white">
    <div class="mx-auto max-w-2xl">
      <header class="mb-8">
        <button
          class="mb-4 inline-flex items-center text-sm text-yellow-300 hover:text-yellow-200 transition"
          @click="goBack"
        >
          ← Kembali
        </button>
        <h1 class="text-3xl font-bold">Pilih Metode Pembayaran</h1>
        <p class="mt-2 text-gray-300">Lengkapi data pembayaran Anda untuk melanjutkan transaksi</p>
      </header>

      <div class="grid gap-6 lg:grid-cols-[1fr_320px]">
        <!-- Payment Methods -->
        <div class="space-y-6">
          <!-- Credit Card / Debit Card -->
          <div class="rounded-lg border border-gray-700 bg-gray-800 p-6">
            <label class="flex cursor-pointer items-start gap-3">
              <input
                v-model="paymentMethod"
                type="radio"
                value="credit_card"
                class="mt-1 cursor-pointer"
              >
              <span class="flex-1">
                <span class="block font-semibold text-gray-100">Kartu Kredit / Debit</span>
                <span class="mt-1 block text-sm text-gray-400">Masukkan data kartu Anda</span>
              </span>
            </label>

            <!-- Card Form -->
            <div v-if="paymentMethod === 'credit_card' || paymentMethod === 'debit_card'" class="mt-4 space-y-4">
              <div>
                <label class="block text-sm font-semibold text-gray-100">Nomor Kartu</label>
                <input
                  class="mt-2 h-11 w-full rounded-md border border-gray-600 bg-gray-700 px-3 text-base text-gray-100 outline-none transition focus:border-yellow-300 focus:ring-2 focus:ring-yellow-300/20"
                  type="text"
                  placeholder="1234 5678 9012 3456"
                  :value="cardNumber"
                  @input="formatCardNumber"
                  maxlength="19"
                >
              </div>

              <div>
                <label class="block text-sm font-semibold text-gray-100">Nama Pemegang Kartu</label>
                <input
                  v-model="cardName"
                  class="mt-2 h-11 w-full rounded-md border border-gray-600 bg-gray-700 px-3 text-base text-gray-100 outline-none transition focus:border-yellow-300 focus:ring-2 focus:ring-yellow-300/20"
                  type="text"
                  placeholder="NAMA LENGKAP"
                >
              </div>

              <div class="grid grid-cols-2 gap-3">
                <div>
                  <label class="block text-sm font-semibold text-gray-100">Berlaku Hingga</label>
                  <input
                    class="mt-2 h-11 w-full rounded-md border border-gray-600 bg-gray-700 px-3 text-base text-gray-100 outline-none transition focus:border-yellow-300 focus:ring-2 focus:ring-yellow-300/20"
                    type="text"
                    placeholder="MM/YY"
                    :value="cardExpiry"
                    @input="formatExpiry"
                    maxlength="5"
                  >
                </div>
                <div>
                  <label class="block text-sm font-semibold text-gray-100">CVV</label>
                  <input
                    class="mt-2 h-11 w-full rounded-md border border-gray-600 bg-gray-700 px-3 text-base text-gray-100 outline-none transition focus:border-yellow-300 focus:ring-2 focus:ring-yellow-300/20"
                    type="text"
                    placeholder="123"
                    :value="cardCVV"
                    @input="formatCVV"
                    maxlength="4"
                  >
                </div>
              </div>

              <!-- Debit Checkbox -->
              <label class="flex items-center gap-2">
                <input
                  v-model="isDebit"
                  type="checkbox"
                  class="cursor-pointer"
                >
                <span class="text-sm text-gray-300">Ini adalah kartu debit</span>
              </label>

              <!-- Visa Info (show if debit is selected) -->
              <div v-if="isDebit" class="rounded-md border border-yellow-300/30 bg-yellow-300/10 p-3">
                <p class="text-sm text-yellow-200">✓ Kartu Visa Debit Anda siap digunakan</p>
              </div>
            </div>
          </div>

          <!-- Mobile Banking -->
          <div class="rounded-lg border border-gray-700 bg-gray-800 p-6">
            <label class="flex cursor-pointer items-start gap-3">
              <input
                v-model="paymentMethod"
                type="radio"
                value="mobile_banking"
                class="mt-1 cursor-pointer"
              >
              <span class="flex-1">
                <span class="block font-semibold text-gray-100">Mobile Banking</span>
                <span class="mt-1 block text-sm text-gray-400">Transfer via aplikasi mobile banking</span>
              </span>
            </label>

            <div v-if="paymentMethod === 'mobile_banking'" class="mt-4">
              <label class="block text-sm font-semibold text-gray-100 mb-2">Pilih Bank</label>
              <select
                v-model="selectedBank"
                class="h-11 w-full rounded-md border border-gray-600 bg-gray-700 px-3 text-base text-gray-100 outline-none transition focus:border-yellow-300 focus:ring-2 focus:ring-yellow-300/20"
              >
                <option value="">-- Pilih Bank --</option>
                <option v-for="bank in banks" :key="bank" :value="bank">{{ bank }}</option>
              </select>
              <p class="mt-2 text-xs text-gray-400">Anda akan diarahkan ke aplikasi mobile banking untuk menyelesaikan pembayaran</p>
            </div>
          </div>

          <!-- E-Wallet -->
          <div class="rounded-lg border border-gray-700 bg-gray-800 p-6">
            <label class="flex cursor-pointer items-start gap-3">
              <input
                v-model="paymentMethod"
                type="radio"
                value="ewallet"
                class="mt-1 cursor-pointer"
              >
              <span class="flex-1">
                <span class="block font-semibold text-gray-100">E-Wallet</span>
                <span class="mt-1 block text-sm text-gray-400">Pembayaran via dompet digital</span>
              </span>
            </label>

            <div v-if="paymentMethod === 'ewallet'" class="mt-4">
              <label class="block text-sm font-semibold text-gray-100 mb-2">Pilih E-Wallet</label>
              <select
                v-model="selectedEWallet"
                class="h-11 w-full rounded-md border border-gray-600 bg-gray-700 px-3 text-base text-gray-100 outline-none transition focus:border-yellow-300 focus:ring-2 focus:ring-yellow-300/20"
              >
                <option value="">-- Pilih E-Wallet --</option>
                <option v-for="wallet in eWallets" :key="wallet" :value="wallet">{{ wallet }}</option>
              </select>
              <p class="mt-2 text-xs text-gray-400">Anda akan diarahkan ke aplikasi {{ selectedEWallet }} untuk menyelesaikan pembayaran</p>
            </div>
          </div>

          <!-- Submit Button -->
          <button
            class="h-12 w-full rounded-md bg-emerald-600 px-4 text-sm font-bold text-white transition hover:bg-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-400/50"
            @click="processPayment"
          >
            Lanjutkan Pembayaran
          </button>
        </div>

        <!-- Order Summary -->
        <aside class="rounded-lg border border-gray-700 bg-gray-800 p-6 h-fit lg:sticky lg:top-6">
          <div class="space-y-4">
            <div>
              <p class="text-xs font-semibold uppercase text-yellow-300">Ringkasan Pesanan</p>
              <h2 class="mt-1 text-lg font-bold">Detail Transaksi</h2>
            </div>

            <div class="space-y-2 border-t border-gray-700 pt-4 text-sm">
              <div class="flex justify-between">
                <span class="text-gray-400">Nama</span>
                <span class="text-right text-gray-100">Customer</span>
              </div>
              <div class="flex justify-between">
                <span class="text-gray-400">Email</span>
                <span class="text-right text-gray-100">Rp.25.000,00</span>
              </div>
              <div class="flex justify-between">
                <span class="text-gray-400">Pengunjung</span>
                <span class="text-right text-gray-100">1 orang</span>
              </div>
            </div>

            <div class="rounded-lg bg-gray-900 p-3">
              <p class="text-xs text-gray-400">Total</p>
              <p class="mt-1 text-2xl font-bold text-yellow-300">Rp.25.000,00</p>
            </div>

            <p class="text-xs text-gray-500">Dengan melanjutkan, Anda setuju dengan syarat dan ketentuan kami</p>
          </div>
        </aside>
      </div>
    </div>
  </main>
</template>
