<script setup>
import { computed, reactive, ref } from 'vue';
import { useRouter } from 'vue-router';
import logoImage from '../../images/Logo.png';

const router = useRouter();

const destinations = [
    {
        id: 'pulau-besar',
        option: 'A',
        name: 'Pulau Besar',
        price: 25000,
        description: 'Rp.25.000,00',
    },
    {
        id: 'pulau-kecil',
        option: 'B',
        name: 'Pulau Kecil',
        price: 15000,
        description: 'Rp.15.000,00',
    },
];

const form = reactive({
    names: '',
    email: '',
    phone: '',
});

const visitorCount = ref(1);
const selectedDestinationId = ref(destinations[0].id);
const paymentStatus = ref('');
const islandImageUrl = logoImage;

const selectedDestination = computed(() => {
    return destinations.find((destination) => destination.id === selectedDestinationId.value) ?? destinations[0];
});

const safeVisitorCount = computed(() => {
    const count = Number(visitorCount.value);

    if (!Number.isFinite(count)) {
        return 1;
    }

    return Math.min(10, Math.max(1, Math.trunc(count)));
});

const totalPrice = computed(() => selectedDestination.value.price * safeVisitorCount.value);

const isFormReady = computed(() => {
    return form.names.trim() !== '' && /\S+@\S+\.\S+/.test(form.email) && form.phone.trim() !== '';
});

function formatCurrency(value) {
    return `Rp.${Number(value).toLocaleString('id-ID')},00`;
}

function syncVisitorCount() {
    visitorCount.value = safeVisitorCount.value;
}

function addVisitor() {
    visitorCount.value = Math.min(10, safeVisitorCount.value + 1);
}

function preparePayment() {
    syncVisitorCount();

    if (!isFormReady.value) {
        paymentStatus.value = 'Lengkapi formulir untuk melanjutkan pembayaran.';
        return;
    }

    // Navigate to payment page
    router.push('/payment');
}
</script>

<template>
    <main class="min-h-screen px-4 py-6 sm:px-6 lg:px-8">
        <div class="mx-auto max-w-6xl">
            <header class="mb-5 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                <div>
                    <p class="text-sm font-semibold uppercase text-yellow-300">Pendaftaran Pengunjung</p>
                    <h1 class="mt-1 text-3xl font-semibold text-white sm:text-4xl">Formulir Tiket Pulau Merak Besar</h1>
                </div>
                <p class="max-w-sm text-sm leading-6 text-gray-300">
                    Pilih tujuan dan jumlah pengunjung untuk melihat jumlah pembayaran berubah secara langsung.
                </p>
            </header>

            <section class="grid gap-5 lg:grid-cols-[minmax(0,1fr)_360px]">
                <form
                    id="booking-form"
                    class="overflow-hidden rounded-lg border border-gray-700 bg-gray-800 shadow-sm"
                    @submit.prevent="preparePayment"
                >
                    <img
                        class="h-44 w-full object-cover sm:h-52"
                        :src="islandImageUrl"
                        alt="Logo Pulau"
                    >

                    <div class="space-y-6 p-5 sm:p-6">
                        <div class="grid gap-4 sm:grid-cols-2">
                            <label class="block sm:col-span-2">
                                <span class="text-sm font-semibold text-gray-100">Nama Lengkap</span>
                                <input
                                    v-model="form.names"
                                    class="mt-2 h-11 w-full rounded-md border border-gray-600 bg-gray-700 px-3 text-base text-gray-100 outline-none transition focus:border-yellow-300 focus:ring-2 focus:ring-yellow-300/20"
                                    name="names"
                                    type="text"
                                    autocomplete="name"
                                    required
                                >
                            </label>

                            <label class="block">
                                <span class="text-sm font-semibold text-gray-100">Email</span>
                                <input
                                    v-model="form.email"
                                    class="mt-2 h-11 w-full rounded-md border border-gray-600 bg-gray-700 px-3 text-base text-gray-100 outline-none transition focus:border-yellow-300 focus:ring-2 focus:ring-yellow-300/20"
                                    name="email"
                                    type="email"
                                    autocomplete="email"
                                    required
                                >
                            </label>

                            <label class="block">
                                <span class="text-sm font-semibold text-gray-100">Nomor Telepon</span>
                                <input
                                    v-model="form.phone"
                                    class="mt-2 h-11 w-full rounded-md border border-gray-600 bg-gray-700 px-3 text-base text-gray-100 outline-none transition focus:border-yellow-300 focus:ring-2 focus:ring-yellow-300/20"
                                    name="phone"
                                    type="tel"
                                    inputmode="tel"
                                    autocomplete="tel"
                                    required
                                >
                            </label>
                        </div>

                        <div>
                            <label class="text-sm font-semibold text-gray-100" for="visitor-count">Jumlah Pengunjung</label>
                            <div class="mt-2 flex max-w-xs gap-2">
                                <input
                                    id="visitor-count"
                                    v-model="visitorCount"
                                    class="h-11 w-24 rounded-md border border-gray-600 bg-gray-700 px-3 text-center text-base font-semibold text-gray-100 outline-none transition focus:border-yellow-300 focus:ring-2 focus:ring-yellow-300/20"
                                    type="number"
                                    min="1"
                                    max="10"
                                    @blur="syncVisitorCount"
                                    @change="syncVisitorCount"
                                >
                                <button
                                    class="h-11 rounded-md bg-emerald-600 px-4 text-sm font-semibold text-white transition hover:bg-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-400/50 disabled:cursor-not-allowed disabled:bg-gray-600"
                                    type="button"
                                    :disabled="safeVisitorCount >= 10"
                                    @click="addVisitor"
                                >
                                    + Tambah
                                </button>
                            </div>
                        </div>

                        <fieldset>
                            <legend class="text-sm font-semibold text-gray-100">Pilihan Tujuan</legend>
                            <div class="mt-2 grid gap-3">
                                <label
                                    v-for="destination in destinations"
                                    :key="destination.id"
                                    class="flex cursor-pointer items-start gap-3 rounded-lg border p-4 transition"
                                    :class="selectedDestinationId === destination.id
                                        ? 'border-[#2f7d68] bg-blue shadow-sm'
                                        : 'border-[#d7e5df] bg-gray hover:border-[#8bbcad]'"
                                >
                                    <input
                                        v-model="selectedDestinationId"
                                        class="sr-only"
                                        type="radio"
                                        name="destination"
                                        :value="destination.id"
                                    >
                                    <span
                                        class="grid h-9 w-9 shrink-0 place-items-center rounded-md text-sm font-bold"
                                        :class="selectedDestinationId === destination.id
                                            ? 'bg-[#2f7d68] text-white'
                                            : 'bg-[#edf2ef] text-[#28564c]'"
                                    >
                                        {{ destination.option }}
                                    </span>
                                    <span class="min-w-0 flex-1">
                                        <span class="block font-semibold text-gray-100">{{ destination.name }}</span>
                                        <span class="mt-1 block text-sm text-gray-300">{{ destination.description }}</span>
                                    </span>
                                    <span class="text-right text-sm font-semibold text-gray-100">
                                        {{ formatCurrency(destination.price) }}
                                    </span>
                                </label>
                            </div>
                        </fieldset>
                    </div>
                </form>

                <aside class="rounded-lg border border-gray-700 bg-gray-900 text-white shadow-sm lg:sticky lg:top-6 lg:self-start">
                    <div class="space-y-5 p-5 sm:p-6">
                        <div>
                            <p class="text-sm font-semibold uppercase text-yellow-300">Pembayaran</p>
                            <h2 class="mt-1 text-2xl font-semibold">Ringkasan Pesanan</h2>
                        </div>

                        <div class="space-y-3 text-sm">
                            <div class="flex items-center justify-between gap-4 border-b border-white/15 pb-3">
                                <span class="text-white/70">Tujuan</span>
                                <span class="text-right font-semibold">{{ selectedDestination.name }}</span>
                            </div>
                            <div class="flex items-center justify-between gap-4 border-b border-white/15 pb-3">
                                <span class="text-white/70">Harga</span>
                                <span class="font-semibold">{{ formatCurrency(selectedDestination.price) }}</span>
                            </div>
                            <div class="flex items-center justify-between gap-4 border-b border-white/15 pb-3">
                                <span class="text-white/70">Total Pengunjung</span>
                                <span class="font-semibold">{{ safeVisitorCount }}</span>
                            </div>
                        </div>

                        <div class="rounded-lg bg-gray-800 p-4 text-gray-100">
                            <p class="text-sm font-semibold text-gray-300">Total Harga</p>
                            <p class="mt-1 text-3xl font-bold">{{ formatCurrency(totalPrice) }}</p>
                        </div>

                        <button
                            class="h-12 w-full rounded-md bg-emerald-600 px-4 text-sm font-bold text-white transition hover:bg-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-400/50"
                            type="submit"
                            form="booking-form"
                        >
                            Lanjut ke Pembayaran
                        </button>

                        <p
                            v-if="paymentStatus"
                            class="rounded-md border border-white/15 bg-white/10 px-3 py-2 text-sm text-white"
                        >
                            {{ paymentStatus }}
                        </p>
                    </div>
                </aside>
            </section>
        </div>
    </main>
</template>
