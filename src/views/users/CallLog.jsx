// Migrated from views/users/CallLog.vue. React rendering; legacy behavior retained for phase one.
import React from 'react';
import { usePage, element, text, list, classes, resolve, inheritAttrs } from '@/migration/runtime.jsx';
import axios from 'axios';
const options = {
  name: 'CallLog',
  components: {},
  data() {
    return {
      callLog: {},
      user: null
    };
  },
  mounted() {
    this.$store.state.filter = false;
    axios.get('/api/auth/users/me/').then(response => {
      this.user = response.data;
      axios.get('callLog-v2/').then(response => this.callLog = response.data.results).catch(e => void 0).finally(() => this.$store.state.runAnimation = false);
    }).catch(e => void 0);
  },
  methods: {
    add_to_blacklist(id) {
      void 0;
    },
    in_blacklist(id) {
      void 0;
      return false;
    },
    setStatus(status) {
      switch (status) {
        case 'Customer : ANSWER ,  Consultant : ANSWER':
          return "<span class='text-success'>تماس موفق</span>";
        case 'Customer : ANSWER ,  Consultant : BUSY':
          return "<span class='text-danger'>عدم پاسخ مشاور</span>";
        case 'Customer : ANSWER ,  Consultant : CANCEL':
          return "<span class='text-danger'>عدم پاسخ مشاور</span>";
        case 'Customer : ANSWER ,  Consultant : CONGESTION':
          return "<span class='text-danger'>عدم پاسخ مشاور</span>";
        case 'Customer : ANSWER ,  Consultant :':
          return "<span class='text-danger'>عدم پاسخ مشاور</span>";
        default:
          void 0;
          return "<span class='text-danger'>تماس ناموفق</span>";
      }
    }
  }
};
export { options };
export default function Page(props) {
  const ctx = usePage(options, props);
  return inheritAttrs(React.createElement(React.Fragment, null, element("div", {
    "className": "CallLog container mt-5"
  }, false, element("div", {
    "className": "bg-white p-lg-3 rounded border"
  }, false, element("div", {
    "className": "col-12 d-none d-lg-block text-right mb-4"
  }, false, element(resolve(options, "router-link"), {
    "to": "/dashboard",
    "className": "btn btn-danger"
  }, true, element("i", {
    "className": "fa fa-close"
  }, false))), ctx.callLog.length ? element("div", {
    "className": "px-3 text-right"
  }, false, element("div", {
    "className": "row"
  }, false, element("div", {
    "className": "col border p-1 p-lg-2"
  }, false, "شناسه تماس"), element("div", {
    "className": "col border p-1 p-lg-2"
  }, false, "نوع تماس | وضعیت"), element("div", {
    "className": "col border p-1 p-lg-2"
  }, false, "مبلغ"), element("div", {
    "className": "col-4 col-lg border p-1 p-lg-2"
  }, false, "تاریخ")), list(ctx.callLog, t => element("div", {
    "key": t.id,
    "className": "row"
  }, false, element("div", {
    "className": "col border p-1 p-lg-2"
  }, false, t.authorId === ctx.user.id ? element("div", {}, false, ctx.in_blacklist(t.id) ? element("button", {
    "className": "btn btn-sm btn-secondary"
  }, false, "مسدود شده ", text(t.id)) : element("button", {
    "onClick": $event => {
      if ((() => {
        ctx.add_to_blacklist(t.id);
      })() === false) $event.preventDefault();
    },
    "className": "btn btn-sm btn-warning"
  }, false, "مسدود کردن ", text(t.id))) : element("div", {}, false, text(t.id))), element("div", {
    "className": classes(["col border p-1 p-lg-2", t.authorId === ctx.user.id ? 'text-success' : ''])
  }, false, element("div", {
    "className": "d-flex"
  }, false, text(t.authorId === ctx.user.id ? ' دریافتی ' : ' گرفته شده '), " | ", element("div", {
    "className": "pr-2",
    "dangerouslySetInnerHTML": {
      __html: ctx.setStatus(t.type) ?? ''
    }
  }, false))), element("div", {
    "className": "col border p-1 p-lg-2"
  }, false, t.call_amount && t.call_amount > 9 ? element("div", {
    "className": "col-lg mb-2"
  }, false, text(String(t.call_amount).substr(0, String(t.call_amount).length - 1))) : element("div", {}, false, "________")), element("div", {
    "className": "col-4 col-lg border p-1 p-lg-2"
  }, false, text(t.jpublish))))) : element("div", {
    "className": "text-danger h6"
  }, false, "موردی یافت نشد")))), props, options);
}
