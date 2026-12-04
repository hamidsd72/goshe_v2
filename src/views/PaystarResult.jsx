// Migrated from views/PaystarResult.vue. React rendering; legacy behavior retained for phase one.
import React from 'react';
import { usePage, element, text, classes, resolve, inheritAttrs } from '@/migration/runtime.jsx';
import { callbackPayload, safeReturnPath } from "@/utils/paymentCallback.js";
import axios from 'axios';
const options = {
  name: 'PaystarResult',
  data() {
    return {
      loading: true,
      phase: 'pending',
      message: '',
      retryable: false,
      orderId: '',
      amount: 0,
      trackingCode: '',
      authorLink: '/dashboard'
    };
  },
  computed: {
    amountToman() {
      return (this.amount / 10).toLocaleString('fa-IR');
    }
  },
  mounted() {
    this.verifyPayment();
  },
  methods: {
    async verifyPayment() {
      this.loading = true;
      this.retryable = false;
      this.phase = 'pending';
      try {
        const payload = callbackPayload(this.$route.query);
        this.orderId = payload.order_id;
        const response = await axios.post('/gateway/paystar/confirm/', payload, {
          timeout: 60000
        });
        const result = response.data;
        if (!result || result.status !== 'success' || String(result.order_id) !== payload.order_id || !Number.isFinite(result.amount) || result.amount <= 0) {
          const error = new Error('پاسخ تأیید پرداخت معتبر نیست؛ برای بررسی با پشتیبانی تماس بگیرید');
          error.retryable = true;
          throw error;
        }
        this.phase = 'success';
        this.message = result.msg;
        this.amount = result.amount;
        this.trackingCode = result.tracking_code || '';
        this.authorLink = safeReturnPath(result.authorLink);
        if (/^\/visits\/[^/?]+\/[^/?]+\?reservation_payment=[0-9a-f-]{36}$/.test(this.authorLink)) {
          const key = this.authorLink.split('reservation_payment=')[1];
          try {
            sessionStorage.setItem('reservation-verified:' + key, String(result.order_id));
            await this.$router.replace(this.authorLink);
          } catch (navigationError) {
            this.message = 'پرداخت تأیید شد و موجودی افزایش یافت؛ برای رزرو نوبت دکمه ادامه را بزنید.';
          }
        }
      } catch (error) {
        const response = error.response;
        this.phase = 'failed';
        if (response) {
          this.message = response.data && response.data.msg || 'بررسی پرداخت ناموفق بود';
          this.retryable = response.status >= 500;
        } else if (error.request || error.retryable) {
          this.message = 'ارتباط برای بررسی پرداخت برقرار نشد؛ نتیجه هنوز مشخص نیست';
          this.retryable = true;
        } else {
          this.message = error.message || 'اطلاعات پرداخت معتبر نیست';
        }
      } finally {
        this.loading = false;
        this.$store.state.runAnimation = false;
      }
    }
  }
};
export { options };
export default function Page(props) {
  const ctx = usePage(options, props);
  return inheritAttrs(React.createElement(React.Fragment, null, element("div", {
    "className": "container mt-5 text-dark text-right",
    "dir": "rtl"
  }, false, element("div", {
    "className": "card shadow-sm mx-auto",
    "style": "max-width: 620px",
    "aria-live": "polite"
  }, false, element("div", {
    "className": "card-body p-4"
  }, false, element("h1", {
    "className": "h4 mb-4"
  }, false, "نتیجه پرداخت"), ctx.loading ? element("div", {
    "role": "status"
  }, false, "در حال بررسی و تأیید پرداخت؛ لطفاً منتظر بمانید…") : element(React.Fragment, {}, false, element("div", {
    "className": classes(["alert", ctx.phase === 'success' ? 'alert-success' : 'alert-danger']),
    "role": "alert"
  }, false, text(ctx.message)), ctx.orderId ? element("p", {}, false, "شماره سفارش: ", text(ctx.orderId)) : null, ctx.phase === 'success' ? element(React.Fragment, {}, false, element("p", {}, false, "مبلغ افزوده‌شده به موجودی: ", text(ctx.amountToman), " تومان"), ctx.trackingCode ? element("p", {}, false, "کد پیگیری: ", text(ctx.trackingCode)) : null, element(resolve(options, "router-link"), {
    "to": ctx.authorLink,
    "className": "btn btn-success ml-2"
  }, true, "ادامه")) : element(React.Fragment, {}, false, ctx.retryable ? element("button", {
    "className": "btn btn-primary ml-2",
    "onClick": $event => {
      ctx.verifyPayment?.($event);
    }
  }, false, "بررسی دوباره پرداخت") : null, ctx.retryable ? element("p", {
    "className": "text-muted small mt-3"
  }, false, "نتیجه هنوز قطعی نیست؛ پیش از پرداخت مجدد، دوباره بررسی کنید یا با پشتیبانی تماس بگیرید.") : element(resolve(options, "router-link"), {
    "to": "/transaction/create/",
    "className": "btn btn-outline-primary ml-2"
  }, true, "بازگشت به افزایش موجودی")), element(resolve(options, "router-link"), {
    "to": "/dashboard",
    "className": "btn btn-outline-secondary"
  }, true, "داشبورد")))))), props, options);
}
