// Migrated from views/visit/MyReservations.vue. React rendering; legacy behavior retained for phase one.
import React from 'react';
import { usePage, element, text, list, resolve, inheritAttrs } from '@/migration/runtime.jsx';
import { labels, dateLabel, timeLabel, toman, errorMessage } from "@/utils/reservations.js";
import axios from 'axios';
const options = {
  name: 'MyReservations',
  data() {
    return {
      items: [],
      next: null,
      loading: false,
      error: '',
      labels
    };
  },
  async mounted() {
    try {
      await this.load();
    } finally {
      this.$store.state.runAnimation = false;
    }
  },
  methods: {
    dateLabel,
    timeLabel,
    toman,
    consultantName(item) {
      return [item.consultant_first_name, item.consultant_last_name].filter(Boolean).join(' ').trim() || 'نام مشاور ثبت نشده';
    },
    async load(more = false) {
      if (this.loading || more && !this.next) return;
      this.loading = true;
      this.error = '';
      try {
        const {
          data
        } = await axios.get(more ? this.next : 'user-register-shift-using-author/');
        const rows = Array.isArray(data) ? data : data && data.results;
        if (!Array.isArray(rows)) throw new Error('Invalid reservation list');
        this.items = more ? this.items.concat(rows) : rows;
        this.next = typeof data.next === 'string' ? data.next : null;
      } catch (error) {
        this.error = errorMessage(error);
      } finally {
        this.loading = false;
      }
    }
  }
};
export { options };
export default function Page(props) {
  const ctx = usePage(options, props);
  return inheritAttrs(React.createElement(React.Fragment, null, element("div", {
    "className": "container py-4 text-right text-dark",
    "dir": "rtl"
  }, false, element("section", {
    "className": "bg-white border rounded p-3",
    "aria-labelledby": "my-reservations-title"
  }, false, element("div", {
    "className": "d-flex flex-wrap align-items-center justify-content-between mb-3"
  }, false, element("h1", {
    "id": "my-reservations-title",
    "className": "h4 mb-2"
  }, false, "نوبت‌های رزروشده من"), element(resolve(options, "router-link"), {
    "to": "/dashboard",
    "className": "btn btn-outline-secondary mb-2"
  }, true, "بازگشت به داشبورد")), element("p", {
    "className": "text-muted"
  }, false, "نوبت‌های شما به وقت تهران نمایش داده می‌شوند. این صفحه فقط برای مشاهده است."), ctx.error ? element("div", {
    "className": "alert alert-danger",
    "role": "alert"
  }, false, text(ctx.error), element("button", {
    "type": "button",
    "className": "btn btn-outline-danger mr-2",
    "disabled": ctx.loading,
    "onClick": () => {
      ctx.load(ctx.items.length > 0);
    }
  }, false, "تلاش مجدد")) : null, ctx.loading ? element("p", {
    "role": "status"
  }, false, "در حال دریافت نوبت‌ها…") : null, !ctx.loading && !ctx.error && !ctx.items.length ? element("p", {
    "className": "text-muted"
  }, false, "هنوز نوبتی رزرو نکرده‌اید.") : null, element("div", {
    "className": "row"
  }, false, list(ctx.items, item => element("div", {
    "key": item.id,
    "className": "col-12 col-lg-6 mb-3"
  }, false, element("article", {
    "className": "card h-100"
  }, false, element("div", {
    "className": "card-header d-flex flex-wrap justify-content-between"
  }, false, element("h2", {
    "className": "h6 mb-1"
  }, false, text(ctx.consultantName(item))), element("span", {
    "className": "badge badge-light"
  }, false, text(ctx.labels[item.status] || 'وضعیت نامشخص'))), element("dl", {
    "className": "card-body mb-0"
  }, false, element("dt", {}, false, "تاریخ و ساعت مشاوره"), element("dd", {}, false, text(ctx.dateLabel(item.visitTime)), "، ساعت ", text(ctx.timeLabel(item.visitTime))), element("dt", {}, false, "مدت مشاوره"), element("dd", {}, false, text(item.duration), " دقیقه"), element("dt", {}, false, "مبلغ رزرو"), element("dd", {}, false, text(ctx.toman(item.amount_rial)), " تومان"), item.refunded_rial > 0 ? element(React.Fragment, {}, false, element("dt", {}, false, "مبلغ برگشتی به کیف پول"), element("dd", {}, false, text(ctx.toman(item.refunded_rial)), " تومان")) : null, element("dt", {}, false, "شماره پیگیری رزرو"), element("dd", {
    "className": "mb-0"
  }, false, text(item.id))))))), ctx.next ? element("button", {
    "type": "button",
    "className": "btn btn-outline-primary",
    "disabled": ctx.loading,
    "onClick": () => {
      ctx.load(true);
    }
  }, false, "نمایش بیشتر") : null))), props, options);
}
