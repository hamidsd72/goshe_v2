// Migrated from components/Logs.vue. React rendering; legacy behavior retained for phase one.
import React from 'react';
import { usePage, element, text, inheritAttrs } from '@/migration/runtime.jsx';
const options = {
  name: 'LogPage',
  props: {
    logs: null
  }
};
export { options };
export default function Page(props) {
  const ctx = usePage(options, props);
  return inheritAttrs(React.createElement(React.Fragment, null, element("div", {
    "className": "logs row"
  }, false, element("div", {
    "className": "col-12 mb-5 h5"
  }, false, "جمع ۴۸٪ مبلغ تماس های مشاوران"), ctx.logs.call ? element("div", {
    "className": "col-lg"
  }, false, element("div", {
    "className": "bg-white text-dark border shadow redu20 p-3 p-lg-5 h5"
  }, false, "امروز ", text(parseInt(ctx.logs.call.today * 48 / 1000)), " تومان")) : null, ctx.logs.call ? element("div", {
    "className": "col-lg"
  }, false, element("div", {
    "className": "bg-white text-dark border shadow redu20 p-3 p-lg-5 h5"
  }, false, "هفته ", text(parseInt(ctx.logs.call.week * 48 / 1000)), " تومان")) : null, ctx.logs.call ? element("div", {
    "className": "col-lg"
  }, false, element("div", {
    "className": "bg-white text-dark border shadow redu20 p-3 p-lg-5 h5"
  }, false, "ماه ", text(parseInt(ctx.logs.call.month * 48 / 1000)), " تومان")) : null, ctx.logs.call ? element("div", {
    "className": "col-lg"
  }, false, element("div", {
    "className": "bg-white text-dark border shadow redu20 p-3 p-lg-5 h5"
  }, false, "سال ", text(parseInt(ctx.logs.call.year * 48 / 1000)), " تومان")) : null, element("div", {
    "className": "col-12 mb-5 mt-4 h5"
  }, false, "جمع مبلغ پیام های مشاوران"), ctx.logs.message ? element("div", {
    "className": "col-lg"
  }, false, element("div", {
    "className": "bg-white text-dark border shadow redu20 p-3 p-lg-5 h5"
  }, false, "امروز ", text(ctx.logs.message.today || 0), " تومان")) : null, ctx.logs.message ? element("div", {
    "className": "col-lg"
  }, false, element("div", {
    "className": "bg-white text-dark border shadow redu20 p-3 p-lg-5 h5"
  }, false, "هفته ", text(ctx.logs.message.week || 0), " تومان")) : null, ctx.logs.message ? element("div", {
    "className": "col-lg"
  }, false, element("div", {
    "className": "bg-white text-dark border shadow redu20 p-3 p-lg-5 h5"
  }, false, "ماه ", text(ctx.logs.message.month || 0), " تومان")) : null, ctx.logs.message ? element("div", {
    "className": "col-lg"
  }, false, element("div", {
    "className": "bg-white text-dark border shadow redu20 p-3 p-lg-5 h5"
  }, false, "سال ", text(ctx.logs.message.year || 0), " تومان")) : null, element("div", {
    "className": "col-12 mb-5 mt-4 h5"
  }, false, "جمع مبلغ پرداختی به مشاوران"), ctx.logs.revenue ? element("div", {
    "className": "col-lg"
  }, false, element("div", {
    "className": "bg-white text-dark border shadow redu20 p-3 p-lg-5 h5"
  }, false, "امروز ", text(ctx.logs.revenue.today || 0), " تومان")) : null, ctx.logs.revenue ? element("div", {
    "className": "col-lg"
  }, false, element("div", {
    "className": "bg-white text-dark border shadow redu20 p-3 p-lg-5 h5"
  }, false, "هفته ", text(ctx.logs.revenue.week || 0), " تومان")) : null, ctx.logs.revenue ? element("div", {
    "className": "col-lg"
  }, false, element("div", {
    "className": "bg-white text-dark border shadow redu20 p-3 p-lg-5 h5"
  }, false, "ماه ", text(ctx.logs.revenue.month || 0), " تومان")) : null, ctx.logs.revenue ? element("div", {
    "className": "col-lg"
  }, false, element("div", {
    "className": "bg-white text-dark border shadow redu20 p-3 p-lg-5 h5"
  }, false, "سال ", text(ctx.logs.revenue.year || 0), " تومان")) : null, element("div", {
    "className": "col-12 mb-5 mt-4 h5"
  }, false, "جمع مبلغ خرید های کاربران"), ctx.logs.buy ? element("div", {
    "className": "col-lg"
  }, false, element("div", {
    "className": "bg-white text-dark border shadow redu20 p-3 p-lg-5 h5"
  }, false, "امروز ", text(ctx.logs.buy.today / 10), " تومان")) : null, ctx.logs.buy ? element("div", {
    "className": "col-lg"
  }, false, element("div", {
    "className": "bg-white text-dark border shadow redu20 p-3 p-lg-5 h5"
  }, false, "هفته ", text(ctx.logs.buy.week / 10), " تومان")) : null, ctx.logs.buy ? element("div", {
    "className": "col-lg"
  }, false, element("div", {
    "className": "bg-white text-dark border shadow redu20 p-3 p-lg-5 h5"
  }, false, "ماه ", text(ctx.logs.buy.month / 10), " تومان")) : null, ctx.logs.buy ? element("div", {
    "className": "col-lg"
  }, false, element("div", {
    "className": "bg-white text-dark border shadow redu20 p-3 p-lg-5 h5"
  }, false, "سال ", text(ctx.logs.buy.year / 10), " تومان")) : null, element("div", {
    "className": "col-12 mb-5 mt-4 h5"
  }, false, "جمع مبلغ هدیه به کاربران"), ctx.logs.gift ? element("div", {
    "className": "col-lg"
  }, false, element("div", {
    "className": "bg-white text-dark border shadow redu20 p-3 p-lg-5 h5"
  }, false, "امروز ", text(ctx.logs.gift.today || 0), " تومان")) : null, ctx.logs.gift ? element("div", {
    "className": "col-lg"
  }, false, element("div", {
    "className": "bg-white text-dark border shadow redu20 p-3 p-lg-5 h5"
  }, false, "هفته ", text(ctx.logs.gift.week || 0), " تومان")) : null, ctx.logs.gift ? element("div", {
    "className": "col-lg"
  }, false, element("div", {
    "className": "bg-white text-dark border shadow redu20 p-3 p-lg-5 h5"
  }, false, "ماه ", text(ctx.logs.gift.month || 0), " تومان")) : null, ctx.logs.gift ? element("div", {
    "className": "col-lg"
  }, false, element("div", {
    "className": "bg-white text-dark border shadow redu20 p-3 p-lg-5 h5"
  }, false, "سال ", text(ctx.logs.gift.year || 0), " تومان")) : null)), props, options);
}
