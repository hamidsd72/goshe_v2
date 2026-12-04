// Migrated from views/visit/Index.vue. React rendering; legacy behavior retained for phase one.
import React from 'react';
import { usePage, element, text, list, inheritAttrs } from '@/migration/runtime.jsx';
import { dateLabel, timeLabel, toman, errorMessage, requestKey } from "@/utils/reservations.js";
import axios from 'axios';
const options = {
  name: 'visitIndex',
  data() {
    return {
      duration: 10,
      phoneNumbers: [],
      slots: [],
      day: '',
      visitTime: '',
      callNumber: '',
      userId: null,
      amountRial: 0,
      loading: false,
      submitting: false,
      error: '',
      success: false,
      key: requestKey(),
      slotRequest: 0,
      selection: '',
      paymentOrder: null
    };
  },
  computed: {
    days() {
      return [...new Set(this.slots.map(s => s.start.slice(0, 10)))];
    },
    daySlots() {
      return this.slots.filter(s => s.start.slice(0, 10) === this.day);
    }
  },
  async mounted() {
    try {
      const {
        data: user
      } = await axios.get('/api/auth/users/me/');
      this.userId = user.id;
      this.callNumber = user.username;
      const numbers = [user.username];
      let url = 'numbers/';
      while (url) {
        const {
          data
        } = await axios.get(url);
        numbers.push(...(Array.isArray(data) ? data : data.results || []).map(n => n.number));
        url = data.next || null;
      }
      this.phoneNumbers = [...new Set(numbers)];
      await this.loadSlots();
      const resume = this.$route.query && this.$route.query.reservation_payment;
      if (resume) {
        const raw = sessionStorage.getItem('reservation:' + resume);
        const draft = raw && JSON.parse(raw);
        const verified = sessionStorage.getItem('reservation-verified:' + resume);
        if (draft && draft.key === resume && draft.userId === this.userId && draft.authorId === Number(this.$route.params.id) && verified === String(draft.orderId)) {
          this.duration = draft.duration;
          this.callNumber = draft.number;
          await this.loadSlots();
          this.amountRial = draft.amount;
          this.day = draft.start.slice(0, 10);
          this.visitTime = draft.start;
          this.key = draft.key;
          this.selection = this.selectionKey();
          await this.getVisit(false);
        }
      }
    } catch (e) {
      this.error = errorMessage(e);
    } finally {
      this.$store.state.runAnimation = false;
    }
  },
  methods: {
    dateLabel,
    timeLabel,
    toman,
    async loadSlots() {
      const request = ++this.slotRequest;
      this.loading = true;
      this.slots = [];
      this.day = '';
      this.visitTime = '';
      try {
        const {
          data
        } = await axios.get('author-shift-list/?authorId=' + this.$route.params.id + '&duration=' + this.duration);
        if (request !== this.slotRequest) return;
        this.slots = data.slots || [];
        this.amountRial = data.amount_rial;
      } catch (e) {
        if (request === this.slotRequest) this.error = errorMessage(e);
      } finally {
        if (request === this.slotRequest) this.loading = false;
      }
    },
    selectionKey() {
      return JSON.stringify([this.$route.params.id, this.duration, this.callNumber, this.visitTime, this.amountRial]);
    },
    async payReservation() {
      const returnPath = this.$route.path + '?reservation_payment=' + this.key;
      const draft = {
        key: this.key,
        userId: this.userId,
        authorId: Number(this.$route.params.id),
        number: this.callNumber,
        duration: this.duration,
        start: this.visitTime,
        amount: this.amountRial,
        orderId: this.paymentOrder
      };
      sessionStorage.setItem('reservation:' + this.key, JSON.stringify(draft));
      if (!this.paymentOrder) {
        const {
          data
        } = await axios.post('transaction/', {
          userId: this.userId,
          amount: this.amountRial,
          authorLink: returnPath
        });
        this.paymentOrder = data.id;
        draft.orderId = this.paymentOrder;
        sessionStorage.setItem('reservation:' + this.key, JSON.stringify(draft));
      }
      const {
        data
      } = await axios.post('/gateway/paystar/create/link/', {
        order_id: this.paymentOrder
      });
      const link = new URL(data.link);
      if (link.protocol !== 'https:' || link.hostname !== 'core.paystar.ir') throw new Error('Invalid payment URL');
      window.location.assign(link.href);
    },
    async getVisit(allowPayment = true) {
      if (this.submitting || !this.visitTime || !this.callNumber) return;
      if (this.selection !== this.selectionKey()) {
        this.selection = this.selectionKey();
        this.key = requestKey();
        this.paymentOrder = null;
      }
      this.submitting = true;
      this.error = '';
      this.success = false;
      try {
        await axios.post('user-register-shift-using-author/', {
          AuthorId: Number(this.$route.params.id),
          number: this.callNumber,
          visitTime: this.visitTime,
          duration: this.duration,
          request_key: this.key,
          quoted_amount_rial: this.amountRial
        });
        if (typeof sessionStorage !== 'undefined') {
          try {
            sessionStorage.removeItem('reservation:' + this.key);
            sessionStorage.removeItem('reservation-verified:' + this.key);
          } catch (storageError) {}
        }
        this.success = true;
        this.key = requestKey();
        await this.loadSlots();
      } catch (e) {
        if (e.response && e.response.data && e.response.data.code === 'insufficient_funds' && allowPayment === true) {
          try {
            await this.payReservation();
          } catch (paymentError) {
            this.error = errorMessage(paymentError);
          }
        } else {
          const definitive = e.response && e.response.status >= 400 && e.response.status < 500;
          this.error = allowPayment === false ? (definitive ? 'پرداخت به کیف پول افزوده شد؛ رزرو ثبت نشد. ' : 'پرداخت تأیید شده؛ نتیجه ثبت رزرو مشخص نیست. برای بررسی دوباره تلاش کنید. ') + errorMessage(e) : errorMessage(e);
        }
        if (e.response && e.response.status === 409) await this.loadSlots();
      } finally {
        this.submitting = false;
      }
    }
  }
};
export { options };
export default function Page(props) {
  const ctx = usePage(options, props);
  return inheritAttrs(React.createElement(React.Fragment, null, element("div", {
    "className": "visit container pt-4 text-right text-dark",
    "dir": "rtl"
  }, false, ctx.error ? element("div", {
    "className": "alert alert-danger",
    "role": "alert"
  }, false, text(ctx.error)) : null, ctx.success ? element("div", {
    "className": "alert alert-success",
    "role": "status"
  }, false, "رزرو قطعی ثبت شد و مبلغ در اعتبار رزرو نگهداری شد.") : null, element("form", {
    "className": "bg-white border rounded p-3",
    "onSubmit": $event => {
      $event.preventDefault();
      ctx.getVisit(true);
    }
  }, false, element("h4", {}, false, "رزرو نوبت مشاوره"), element("p", {}, false, "رزرو از فردا تا ۱۴ روز آینده، بر اساس ساعت کاری مشاور و به وقت تهران است. در زمان رزرو با هر دو شماره تماس گرفته می‌شود."), element("div", {
    "className": "row"
  }, false, element("div", {
    "className": "col-lg-6"
  }, false, element("label", {
    "htmlFor": "reservation-duration"
  }, false, "مدت مشاوره"), element("select", {
    "id": "reservation-duration",
    "className": "form-control mb-3",
    "disabled": ctx.submitting,
    "__model": {
      value: ctx.duration,
      set: $eventValue => {
        ctx.duration = $eventValue;
      },
      number: true
    },
    "__inputType": "text",
    "onChange": $event => {
      ctx.loadSlots?.($event);
    }
  }, false, list([10, 30, 60], minutes => element("option", {
    "key": minutes,
    "value": minutes
  }, false, text(minutes), " دقیقه")))), element("div", {
    "className": "col-lg-6"
  }, false, element("label", {
    "htmlFor": "reservation-number"
  }, false, "شماره تماس شما"), element("select", {
    "id": "reservation-number",
    "className": "form-control mb-3",
    "disabled": ctx.submitting,
    "__model": {
      value: ctx.callNumber,
      set: $eventValue => {
        ctx.callNumber = $eventValue;
      },
      number: false
    },
    "__inputType": "text"
  }, false, list(ctx.phoneNumbers, number => element("option", {
    "key": number,
    "value": number
  }, false, text(number))))), element("div", {
    "className": "col-lg-6"
  }, false, element("label", {
    "htmlFor": "reservation-date"
  }, false, "روز مشاوره"), element("select", {
    "id": "reservation-date",
    "className": "form-control mb-3",
    "disabled": ctx.loading || ctx.submitting,
    "__model": {
      value: ctx.day,
      set: $eventValue => {
        ctx.day = $eventValue;
      },
      number: false
    },
    "__inputType": "text",
    "onChange": () => {
      ctx.visitTime = '';
    }
  }, false, element("option", {
    "value": ""
  }, false, "روز را انتخاب کنید"), list(ctx.days, date => element("option", {
    "key": date,
    "value": date
  }, false, text(ctx.dateLabel(date + 'T12:00:00+03:30')))))), element("div", {
    "className": "col-lg-6"
  }, false, element("label", {
    "htmlFor": "reservation-time"
  }, false, "ساعت آزاد"), element("select", {
    "id": "reservation-time",
    "className": "form-control mb-3",
    "disabled": ctx.loading || ctx.submitting || !ctx.day,
    "__model": {
      value: ctx.visitTime,
      set: $eventValue => {
        ctx.visitTime = $eventValue;
      },
      number: false
    },
    "__inputType": "text"
  }, false, element("option", {
    "value": ""
  }, false, "ساعت را انتخاب کنید"), list(ctx.daySlots, slot => element("option", {
    "key": slot.start,
    "value": slot.start
  }, false, text(ctx.timeLabel(slot.start)), " تا ", text(ctx.timeLabel(slot.end))))))), element("p", {}, false, "مبلغ: ", text(ctx.toman(ctx.amountRial)), " تومان. در صورت کمبود موجودی، مبلغ کامل از طریق درگاه پرداخت می‌شود. نوبت پس از پرداخت و بررسی مجدد زمان آزاد ثبت می‌شود."), ctx.loading ? element("p", {}, false, "در حال دریافت زمان‌های آزاد…") : !ctx.slots.length ? element("p", {}, false, "برای این مدت، نوبت آزادی در ۱۴ روز آینده وجود ندارد.") : null, element("p", {}, false, "در صورت لغو توسط مشاور، مبلغ کامل به کیف پول برمی‌گردد. اعتبار استفاده‌نشده تماس نیز پس از دریافت نتیجه تماس بازگردانده می‌شود."), element("button", {
    "className": "btn btn-success",
    "disabled": ctx.submitting || ctx.loading || !ctx.visitTime || !ctx.callNumber
  }, false, text(ctx.submitting ? 'در حال ثبت…' : 'ثبت قطعی و کسر از کیف پول'))))), props, options);
}
