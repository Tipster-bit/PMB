import { createRouter, createWebHistory } from 'vue-router';
import BookingForm from './components/BookingForm.vue';
import PaymentMethod from './components/PaymentMethod.vue';

const routes = [
  {
    path: '/',
    name: 'booking',
    component: BookingForm,
  },
  {
    path: '/payment',
    name: 'payment',
    component: PaymentMethod,
  },
];

const router = createRouter({
  history: createWebHistory('/PMB/public/'),
  routes,
});

export default router;
