// Migrated from views/visit/Show.vue. React rendering; legacy behavior retained for phase one.
import React from 'react';
import { usePage, element, text, list, inheritAttrs } from '@/migration/runtime.jsx';
import { labels, dateLabel, timeLabel, toman, errorMessage } from "@/utils/reservations.js";
import axios from 'axios';
const options = {
  name: 'consultantReservations',
  data() {
    return {
      items: [],
      next: null,
      loading: false,
      error: '',
      success: false,
      selected: null,
      cancelling: null,
      labels
    };
  },
  async mounted() {
    await this.load();
    this.$store.state.runAnimation = false;
  },
  methods: {
    dateLabel,
    timeLabel,
    toman,
    customerName(item) {
      return [item.customer_first_name, item.customer_last_name].filter(Boolean).join(' ').trim() || 'نام کاربر ثبت نشده';
    },
    async load(more = false) {
      this.loading = true;
      try {
        const {
          data
        } = await axios.get(more ? this.next : 'author-shift/');
        const rows = Array.isArray(data) ? data : data.results || [];
        this.items = more ? this.items.concat(rows) : rows;
        this.next = data.next || null;
      } catch (e) {
        this.error = errorMessage(e);
      } finally {
        this.loading = false;
      }
    },
    async cancelVisit() {
      if (!this.selected || this.cancelling !== null) return;
      this.cancelling = this.selected.id;
      this.error = '';
      this.success = false;
      try {
        await axios.post('author-shift/' + this.selected.id + '/cancel/', {});
        this.selected = null;
        this.success = true;
        await this.load();
      } catch (e) {
        this.error = errorMessage(e);
      } finally {
        this.cancelling = null;
      }
    }
  }
};
export { options };
export default function Page(props) {
  const ctx = usePage(options, props);
  return inheritAttrs(React.createElement(React.Fragment, null, element("div", {
    "className": "visit container pt-4 text-dark text-right",
    "dir": "rtl"
  }, false, ctx.error ? element("div", {
    "className": "alert alert-danger",
    "role": "alert"
  }, false, text(ctx.error)) : null, ctx.success ? element("div", {
    "className": "alert alert-success",
    "role": "status"
  }, false, "رزرو لغو شد؛ اعتبار کاربر برگشت خورد و پیامک اطلاع‌رسانی در صف قرار گرفت.") : null, element("section", {
    "className": "bg-white border rounded p-3"
  }, false, element("h4", {}, false, "تماس‌های رزروشده"), ctx.loading ? element("p", {}, false, "در حال دریافت…") : !ctx.items.length ? element("p", {}, false, "رزروی وجود ندارد.") : null, list(ctx.items, item => element("article", {
    "key": item.id,
    "className": "card my-3 p-3"
  }, false, element("p", {}, false, "نام کاربر: ", text(ctx.customerName(item))), element("p", {}, false, text(ctx.dateLabel(item.visitTime)), "، ساعت ", text(ctx.timeLabel(item.visitTime)), " — ", text(item.duration), " دقیقه"), element("p", {}, false, text(ctx.labels[item.status] || item.status), " — ", text(ctx.toman(item.amount_rial)), " تومان"), item.can_cancel ? element("button", {
    "className": "btn btn-outline-danger",
    "disabled": ctx.cancelling !== null,
    "onClick": () => {
      ctx.selected = item;
    }
  }, false, "لغو رزرو و برگشت اعتبار") : null)), ctx.next ? element("button", {
    "className": "btn btn-outline-secondary",
    "disabled": ctx.loading,
    "onClick": () => {
      ctx.load(true);
    }
  }, false, "نمایش بیشتر") : null), ctx.selected ? element("div", {
    "className": "modal d-block",
    "role": "dialog",
    "aria-modal": "true",
    "aria-labelledby": "cancel-reservation-title",
    "style": "background:rgba(0,0,0,.5)"
  }, false, element("div", {
    "className": "modal-dialog"
  }, false, element("div", {
    "className": "modal-content p-3"
  }, false, element("h5", {
    "id": "cancel-reservation-title"
  }, false, "لغو رزرو مشاوره"), element("p", {}, false, "رزرو ", text(ctx.dateLabel(ctx.selected.visitTime)), " ساعت ", text(ctx.timeLabel(ctx.selected.visitTime)), " لغو و مبلغ کامل به کیف پول کاربر برگردانده شود؟"), element("button", {
    "className": "btn btn-danger mb-2",
    "disabled": ctx.cancelling !== null,
    "onClick": $event => {
      ctx.cancelVisit?.($event);
    }
  }, false, text(ctx.cancelling !== null ? 'در حال لغو…' : 'تأیید لغو رزرو')), element("button", {
    "className": "btn btn-secondary",
    "disabled": ctx.cancelling !== null,
    "onClick": () => {
      ctx.selected = null;
    }
  }, false, "بازگشت")))) : null)), props, options);
}
